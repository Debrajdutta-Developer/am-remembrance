import { useEffect, useRef, useState } from "react";

/* Synthesized rain (filtered noise) + actual romantic song audio (Aaja Sanam) with AM radio filter.
   Starts unmuted; user can toggle. Cozy ambient environment. */

export function AudioController({ active }: { active: boolean }) {
  const [muted, setMuted] = useState(false); // Start unmuted by default
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const rainRef = useRef<AudioNode | null>(null);
  const songRef = useRef<HTMLAudioElement | null>(null);
  const songSourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  useEffect(() => {
    return () => {
      if (songRef.current) songRef.current.pause();
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const start = async () => {
    // Initialize AudioContext
    let ctx = ctxRef.current;
    if (!ctx) {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      ctxRef.current = ctx;
    }

    // Initialize Master Gain Node
    let master = masterRef.current;
    if (!master) {
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      masterRef.current = master;
    }

    // 1. Play the actual downloaded Aaja Sanam audio file
    if (!songRef.current) {
      const audio = new Audio("/aaja-sanam.mp3");
      audio.loop = true;
      audio.crossOrigin = "anonymous";
      songRef.current = audio;
    }

    // Connect song to AudioContext exactly once
    if (!songSourceRef.current && songRef.current) {
      const source = ctx.createMediaElementSource(songRef.current);
      songSourceRef.current = source;

      // Radio Filter: Bandpass filter centered around mid frequencies (like a small AM radio speaker)
      const radioFilter = ctx.createBiquadFilter();
      radioFilter.type = "bandpass";
      radioFilter.frequency.value = 1100; // Peak mid-range frequencies
      radioFilter.Q.value = 1.0; // Narrow band to sound tinny and nostalgic

      // Song Gain Node: very low volume to make it soft and cozy
      const songGain = ctx.createGain();
      songGain.gain.value = 0.11; // Cozy radio volume, turned up slightly

      // Connect: Source -> Radio EQ Filter -> Volume Gain -> Master Output
      source.connect(radioFilter).connect(songGain).connect(master);
    }

    // Start playback
    songRef.current.play().catch((e) => console.log("Song play blocked", e));

    // 2. Play the synthesized rain AudioContext
    if (!rainRef.current) {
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
      lp.frequency.value = 450; // Soft, warm, low-pitched rain (no harsh high hiss)

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.22; // Low background rain volume

      rain.connect(lp).connect(rainGain).connect(master);
      rain.start();
      rainRef.current = rain;
    }

    // Resume context if suspended
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    // Fade in master gain slowly for a cozy transition
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2.0);
  };

  const stop = () => {
    if (songRef.current) {
      songRef.current.pause();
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
      if (!ctxRef.current || ctxRef.current.state !== "running" || (songRef.current && songRef.current.paused)) {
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