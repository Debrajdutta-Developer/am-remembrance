import { useEffect, useRef, useState } from "react";

/* Synthesized rain (filtered noise) + soft piano arpeggio.
   No external audio files required. Starts muted; user toggles. */

const PIANO_NOTES = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63]; // C E G C G E

export function AudioController({ active }: { active: boolean }) {
  const [muted, setMuted] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const rainRef = useRef<AudioNode | null>(null);
  const pianoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pianoTimerRef.current) window.clearInterval(pianoTimerRef.current);
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const start = async () => {
    if (ctxRef.current) {
      await ctxRef.current.resume();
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
    lp.frequency.value = 1400;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.55;
    rain.connect(lp).connect(rainGain).connect(master);
    rain.start();
    rainRef.current = rain;

    // Soft piano (sine + decay envelope)
    const playNote = (freq: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
      osc.connect(g).connect(master);
      osc.start(now);
      osc.stop(now + 2.5);
    };
    let i = 0;
    pianoTimerRef.current = window.setInterval(() => {
      playNote(PIANO_NOTES[i % PIANO_NOTES.length] / 2); // octave down
      i++;
    }, 1700);

    // fade in
    master.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 1.5);
  };

  const stop = () => {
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