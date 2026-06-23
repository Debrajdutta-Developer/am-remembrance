import { useEffect, useRef, useState } from "react";
import { AAJA_SANAM_MELODY } from "./content";

/* Synthesized rain (filtered noise) + soft romantic melody (Aaja Sanam).
   No external audio files required. Starts unmuted; user can toggle. */

export function AudioController({ active }: { active: boolean }) {
  const [muted, setMuted] = useState(false); // Start unmuted by default
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const rainRef = useRef<AudioNode | null>(null);
  const pianoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pianoTimerRef.current) window.clearTimeout(pianoTimerRef.current);
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const start = async () => {
    if (ctxRef.current) {
      await ctxRef.current.resume();
      if (masterRef.current) {
        masterRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
        masterRef.current.gain.linearRampToValueAtTime(0.4, ctxRef.current.currentTime + 1.5);
      }
      if (!pianoTimerRef.current) {
        startPianoLoop(ctxRef.current, masterRef.current!);
      }
      return;
    }
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    masterRef.current = master;

    // Rain — pink-ish noise through lowpass
    const bufSize = 2 * ctx.sampleRate;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 3.5;
    }
    const rain = ctx.createBufferSource();
    rain.buffer = buf;
    rain.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 650; // Slower, softer, warmer rain sound
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.16; // Turned down rain volume (was 0.55)
    rain.connect(lp).connect(rainGain).connect(master);
    rain.start();
    rainRef.current = rain;

    // Start piano melody loop
    startPianoLoop(ctx, master);

    // fade in
    master.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 1.5);
  };

  const startPianoLoop = (ctx: AudioContext, destinationNode: AudioNode) => {
    if (pianoTimerRef.current) {
      window.clearTimeout(pianoTimerRef.current);
    }
    
    let noteIndex = 0;
    const beatDuration = 480; // Dreamy slow beat duration for soft background romantic melody

    const playNextPiano = () => {
      if (ctx.state === "closed" || !ctxRef.current) return;

      const currentNote = AAJA_SANAM_MELODY[noteIndex];
      const frequency = currentNote.f;
      const durationMs = currentNote.d * beatDuration;

      if (frequency > 0) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine"; // Pure warm sine wave for background
        osc.frequency.value = frequency;
        
        const now = ctx.currentTime;
        g.gain.setValueAtTime(0, now);
        // Play in turned up voice (0.16 is clearly audible and sweet)
        g.gain.linearRampToValueAtTime(0.16, now + 0.15); // soft romantic attack
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.0); // long sustain decay
        
        osc.connect(g).connect(destinationNode);
        osc.start(now);
        osc.stop(now + 3.2);
      }

      noteIndex = (noteIndex + 1) % AAJA_SANAM_MELODY.length;
      
      if (pianoTimerRef.current !== null) {
        pianoTimerRef.current = window.setTimeout(playNextPiano, durationMs);
      }
    };

    pianoTimerRef.current = window.setTimeout(playNextPiano, 0);
  };

  const stop = () => {
    if (pianoTimerRef.current) {
      window.clearTimeout(pianoTimerRef.current);
      pianoTimerRef.current = null;
    }
    const m = masterRef.current;
    const ctx = ctxRef.current;
    if (m && ctx) {
      m.gain.cancelScheduledValues(ctx.currentTime);
      m.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    }
  };

  useEffect(() => {
    if (active && !muted) start();
    if (muted) stop();
  }, [active, muted]);

  // Autoplay bypass: trigger audio initialization on the first user interaction anywhere on the page
  useEffect(() => {
    if (!active || muted) return;

    const handleGesture = () => {
      if (!ctxRef.current || ctxRef.current.state !== "running") {
        start().catch(() => {});
      }
      cleanup();
    };

    const cleanup = () => {
      document.removeEventListener("click", handleGesture);
      document.removeEventListener("touchstart", handleGesture);
      document.removeEventListener("keydown", handleGesture);
    };

    document.addEventListener("click", handleGesture);
    document.addEventListener("touchstart", handleGesture);
    document.addEventListener("keydown", handleGesture);
    return cleanup;
  }, [active, muted]);

  // Page flip click sound
  useEffect(() => {
    const handler = () => {
      const ctx = ctxRef.current;
      if (!ctx || muted) return;
      const noise = ctx.createBufferSource();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.18, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      noise.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 2400;
      bp.Q.value = 1.2;
      const g = ctx.createGain();
      g.gain.value = 0.35;
      noise.connect(bp).connect(g).connect(masterRef.current!);
      noise.start();
    };
    window.addEventListener("scrapbook:flip", handler);
    return () => window.removeEventListener("scrapbook:flip", handler);
  }, [muted]);

  return (
    <button
      type="button"
      onClick={() => setMuted((m) => !m)}
      className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition"
      style={{
        background: "rgba(30,22,16,0.55)",
        border: "1px solid rgba(240,220,180,0.25)",
        color: "#f5e4c8",
      }}
      aria-label={muted ? "Unmute" : "Mute"}
    >
      {muted ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 010 7" />
          <path d="M18 6a8 8 0 010 12" />
        </svg>
      )}
    </button>
  );
}