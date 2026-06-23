import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MutableRefObject } from "react";
import deskScene from "@/assets/desk-scene.jpg";
import pageTexture from "@/assets/page-texture.jpg";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { ENDING_LINE_1, ENDING_LINE_2, LAG_JA_GALE_MELODY } from "./content";

/* Post-book ambient room. Morning gradually arrives, rain fades, user can
   keep exploring: letter, memory jar, music box, photo wall, candle,
   window, drawer, optional voice cassette. */

const MEMORIES = [
  "প্রথম দেখা",
  "সেই বৃষ্টির দিন",
  "তোমার হাসি",
  "আমাদের প্রিয় গান",
  "চায়ের কাপে তোমার নাম",
  "রান্নাঘরে তোমার নাচ",
  "ঘুম-ঘুম চোখে তোমার মুখ",
  "প্রথম 'ভালোবাসি' বলা",
  "তোমার হাত ধরে রাস্তা পার হওয়া",
  "শীতের সকালে তোমার চাদর",
];

const LETTER_LINES = [
  "তুমি এই অব্দি পড়েছ — মানে এখনো একটু জায়গা আছে আমার জন্য।",
  "এই ছোট্ট চিঠিটা শুধু তোমার চোখের জন্য।",
  "আমি জানি কথায় সব ফেরানো যায় না,",
  "তবু রোজ একটু একটু করে নিজেকে ভালো বানাচ্ছি — তোমার যোগ্য হওয়ার জন্য।",
  "তুমি ভালো থেকো। অনেক ভালো থেকো।",
  "— আমি",
];

const CANDLE_SECRET = "তিনবার ছুঁলে — তিনটা ইচ্ছে। সবগুলোতে শুধু তুমি।";
const WINDOW_QUOTE = "বৃষ্টি থামবে, রোদ উঠবে — তুমিও একদিন হাসবে আবার।";
const DRAWER_SECRET = "এই ড্রয়ারে রাখা — তোমার নামে লেখা একটা পুরোনো টিকিট।";
const BOOK_LONG_PRESS_SECRET = "এই বইয়ের প্রত্যেকটা পাতার নিচে — আমার নাম লেখা।";

type Modal =
  | null
  | { kind: "letter" }
  | { kind: "memory"; text: string }
  | { kind: "secret"; title: string; body: string }
  | { kind: "cassette" };

export function AmbientDesk({ onReplay }: { onReplay: () => void }) {
  const [modal, setModal] = useState<Modal>(null);
  const [candleTaps, setCandleTaps] = useState(0);
  const [music, setMusic] = useState(false);
  const [voiceUrl, setVoiceUrl] = useState<string | null>(null);
  const [photos, setPhotos] = useState<(string | null)[]>([null, null, null, null]);
  const longPressTimer = useRef<number | null>(null);
  const voiceInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (musicTimerRef.current) window.clearTimeout(musicTimerRef.current);
      if (musicCtxRef.current) musicCtxRef.current.close().catch(() => {});
    };
  }, []);

  // Morning arrives: fade dawn light over ~30s
  const [dawn, setDawn] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const t = (performance.now() - t0) / 30000;
      setDawn(Math.min(1, t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const tapCandle = () => {
    const next = candleTaps + 1;
    setCandleTaps(next);
    if (next >= 3) {
      setCandleTaps(0);
      setModal({ kind: "secret", title: "একটা গোপন কথা", body: CANDLE_SECRET });
    }
  };

  const onBookPressStart = () => {
    longPressTimer.current = window.setTimeout(() => {
      setModal({ kind: "secret", title: "বইয়ের নিচে", body: BOOK_LONG_PRESS_SECRET });
    }, 750);
  };
  const onBookPressEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const toggleMusic = () => {
    if (music) {
      setMusic(false);
      if (musicCtxRef.current) {
        musicCtxRef.current.close().catch(() => {});
        musicCtxRef.current = null;
      }
      if (musicTimerRef.current) {
        window.clearTimeout(musicTimerRef.current);
        musicTimerRef.current = null;
      }
    } else {
      setMusic(true);
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      musicCtxRef.current = ctx;

      let noteIndex = 0;
      const beatDuration = 320; // gentle music box speed

      const playNext = () => {
        if (ctx.state === "closed" || !musicCtxRef.current) return;
        const currentNote = LAG_JA_GALE_MELODY[noteIndex];
        const frequency = currentNote.f;
        const durationMs = currentNote.d * beatDuration;

        if (frequency > 0) {
          const now = ctx.currentTime;

          // Main metal tine sound (sine with quick pitch attack pluck)
          const o1 = ctx.createOscillator();
          const g1 = ctx.createGain();
          o1.type = "sine";
          o1.frequency.setValueAtTime(frequency * 1.015, now);
          o1.frequency.exponentialRampToValueAtTime(frequency, now + 0.015);
          
          g1.gain.setValueAtTime(0, now);
          g1.gain.linearRampToValueAtTime(0.18, now + 0.008); // fast strike
          const decay = Math.max(0.8, (durationMs / 1000) * 1.8);
          g1.gain.exponentialRampToValueAtTime(0.0001, now + decay);
          
          o1.connect(g1).connect(ctx.destination);
          o1.start(now);
          o1.stop(now + decay + 0.1);

          // Metallic bell ring (triangle wave at 2nd harmonic)
          const o2 = ctx.createOscillator();
          const g2 = ctx.createGain();
          o2.type = "triangle";
          o2.frequency.setValueAtTime(frequency * 2 * 1.015, now);
          o2.frequency.exponentialRampToValueAtTime(frequency * 2, now + 0.015);
          
          g2.gain.setValueAtTime(0, now);
          g2.gain.linearRampToValueAtTime(0.04, now + 0.008); // bright harmonic ring
          g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
          
          o2.connect(g2).connect(ctx.destination);
          o2.start(now);
          o2.stop(now + 0.75);
        }

        noteIndex = (noteIndex + 1) % LAG_JA_GALE_MELODY.length;
        musicTimerRef.current = window.setTimeout(playNext, durationMs);
      };

      playNext();
    }
  };

  const randomMemory = () => {
    const text = MEMORIES[Math.floor(Math.random() * MEMORIES.length)];
    setModal({ kind: "memory", text });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2.2 }}
      className="fixed inset-0 overflow-hidden"
    >
      {/* Room backdrop (night→dawn) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${deskScene})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: `brightness(${0.7 + dawn * 0.35}) saturate(${0.85 + dawn * 0.25}) hue-rotate(${-dawn * 8}deg)`,
          transition: "filter 1.5s ease",
        }}
      />
      {/* Dawn wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 85% 15%, rgba(255,220,160,VAR) 0%, rgba(255,180,120,VAR2) 25%, transparent 55%)"
              .replace("VAR2", String(dawn * 0.35))
              .replace("VAR", String(dawn * 0.65)),
          mixBlendMode: "screen",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 55%, transparent 30%, rgba(0,0,0,${0.55 - dawn * 0.25}) 80%)`,
        }}
      />
      {/* Floating dust in sunbeam */}
      <DustMotes intensity={dawn} />
      {/* Soft curtain breeze near window */}
      <Curtain dawn={dawn} />

      {/* Top gentle ending lines */}
      <motion.div
        className="absolute top-6 left-0 right-0 px-6 text-center z-10 pointer-events-none"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 2 }}
      >
        <p
          style={{
            fontFamily: "'Galada', cursive",
            fontSize: "0.95rem",
            color: "#f5e0b8",
            textShadow: "0 1px 4px rgba(0,0,0,0.7)",
            lineHeight: 1.6,
          }}
        >
          {ENDING_LINE_2}
        </p>
        <p
          className="mt-1"
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: "0.85rem",
            color: "#e8c89a",
            textShadow: "0 1px 4px rgba(0,0,0,0.7)",
          }}
        >
          {ENDING_LINE_1}
        </p>
      </motion.div>

      {/* The desk — interactive objects laid out */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6 pt-2">
        <div className="mx-auto" style={{ maxWidth: 480 }}>
          {/* Photo wall / corkboard */}
          <Corkboard photos={photos} onChange={(i, v) => {
            setPhotos((p) => {
              const n = [...p];
              n[i] = v;
              return n;
            });
          }} />

          {/* Desk row */}
          <div className="mt-3 grid grid-cols-4 gap-2 items-end">
            {/* Candle */}
            <button
              type="button"
              onClick={tapCandle}
              className="flex flex-col items-center gap-1"
              aria-label="Candle"
            >
              <Candle />
              <span style={chipStyle}>মোমবাতি</span>
            </button>

            {/* Letter */}
            <button
              type="button"
              onClick={() => setModal({ kind: "letter" })}
              className="flex flex-col items-center gap-1"
              aria-label="Letter"
            >
              <Letter />
              <span style={chipStyle}>চিঠি</span>
            </button>

            {/* Memory jar */}
            <button
              type="button"
              onClick={randomMemory}
              className="flex flex-col items-center gap-1"
              aria-label="Memory jar"
            >
              <MemoryJar />
              <span style={chipStyle}>স্মৃতির বয়াম</span>
            </button>

            {/* Music box */}
            <button
              type="button"
              onClick={toggleMusic}
              className="flex flex-col items-center gap-1"
              aria-label="Music box"
            >
              <MusicBox playing={music} />
              <span style={chipStyle}>{music ? "বাজছে..." : "মিউজিক বক্স"}</span>
            </button>
          </div>

          {/* Second row: drawer + book + window + cassette */}
          <div className="mt-3 grid grid-cols-4 gap-2 items-end">
            <button
              type="button"
              onClick={() => setModal({ kind: "secret", title: "ড্রয়ারে লুকানো", body: DRAWER_SECRET })}
              className="flex flex-col items-center gap-1"
              aria-label="Drawer"
            >
              <Drawer />
              <span style={chipStyle}>ড্রয়ার</span>
            </button>

            <button
              type="button"
              onPointerDown={onBookPressStart}
              onPointerUp={onBookPressEnd}
              onPointerLeave={onBookPressEnd}
              onClick={onReplay}
              className="flex flex-col items-center gap-1"
              aria-label="Book"
            >
              <ClosedBook />
              <span style={chipStyle}>আবার পড়ো</span>
            </button>

            <button
              type="button"
              onClick={() => setModal({ kind: "secret", title: "জানালার বাইরে", body: WINDOW_QUOTE })}
              className="flex flex-col items-center gap-1"
              aria-label="Window"
            >
              <Window dawn={dawn} />
              <span style={chipStyle}>জানালা</span>
            </button>

            {/* Cassette: hidden unless audio uploaded */}
            {voiceUrl ? (
              <button
                type="button"
                onClick={() => setModal({ kind: "cassette" })}
                className="flex flex-col items-center gap-1"
                aria-label="Voice message"
              >
                <Cassette />
                <span style={chipStyle}>ভয়েস</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => voiceInputRef.current?.click()}
                className="flex flex-col items-center gap-1 opacity-60"
                aria-label="Upload voice"
              >
                <Cassette muted />
                <span style={chipStyle}>ভয়েস +</span>
              </button>
            )}
            <input
              ref={voiceInputRef}
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                setVoiceUrl(URL.createObjectURL(f));
                setModal({ kind: "cassette" });
              }}
            />
          </div>

          <p
            className="mt-3 text-center"
            style={{
              fontFamily: "'Caveat', cursive",
              color: "#e8c89a",
              fontSize: "0.8rem",
              textShadow: "0 1px 3px rgba(0,0,0,0.6)",
            }}
          >
            থাকো যতক্ষণ ইচ্ছে — ঘরটা তোমার
          </p>
        </div>
      </div>

      {/* Modal overlays */}
      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setModal(null)}
            style={{ background: "rgba(10,6,4,0.65)", backdropFilter: "blur(6px)" }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative w-full max-w-sm overflow-hidden"
              style={{
                backgroundImage: `url(${pageTexture})`,
                backgroundSize: "cover",
                backgroundColor: "#f5ecd8",
                padding: "22px 22px 26px",
                borderRadius: 4,
                boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
                transform: "rotate(-1deg)",
              }}
            >
              {modal.kind === "letter" && <LetterContent />}
              {modal.kind === "memory" && <MemoryContent text={modal.text} onAnother={randomMemory} />}
              {modal.kind === "secret" && <SecretContent title={modal.title} body={modal.body} />}
              {modal.kind === "cassette" && (
                <CassetteContent
                  url={voiceUrl}
                  audioRef={audioRef}
                  onUploadNew={() => voiceInputRef.current?.click()}
                />
              )}
              <button
                type="button"
                onClick={() => setModal(null)}
                className="absolute top-2 right-3"
                style={{ fontFamily: "'Caveat', cursive", color: "#7a5a3a", fontSize: "1.4rem" }}
                aria-label="Close"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const chipStyle: CSSProperties = {
  fontFamily: "'Hind Siliguri', sans-serif",
  fontSize: "0.62rem",
  color: "#f5e0b8",
  textShadow: "0 1px 3px rgba(0,0,0,0.7)",
  letterSpacing: 0.2,
};

/* ---------- Visual objects ---------- */

function Candle() {
  return (
    <div className="relative" style={{ width: 36, height: 64 }}>
      <motion.div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 0,
          width: 10,
          height: 16,
          background:
            "radial-gradient(circle at 50% 30%, #fff2c0 0%, #ffb060 45%, #ff6028 85%, transparent 100%)",
          borderRadius: "50% 50% 40% 40%",
          filter: "blur(0.5px) drop-shadow(0 0 8px rgba(255,170,80,0.7))",
          transformOrigin: "50% 100%",
        }}
        animate={{ scale: [1, 1.08, 0.95, 1.05, 1], rotate: [-2, 2, -1, 1, -2] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: 14, width: 1.5, height: 6, background: "#3a2418" }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0"
        style={{
          width: 22,
          height: 42,
          background: "linear-gradient(180deg, #f4dcc0 0%, #d8b48a 100%)",
          borderRadius: "3px 3px 4px 4px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.5), inset -3px 0 0 rgba(0,0,0,0.12)",
        }}
      />
    </div>
  );
}

function Letter() {
  return (
    <motion.div
      whileHover={{ y: -2, rotate: -3 }}
      className="relative"
      style={{
        width: 56,
        height: 38,
        background: "linear-gradient(135deg, #f5e8c8 0%, #e0c89a 100%)",
        boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
        transform: "rotate(-4deg)",
        borderRadius: 2,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, transparent 49%, rgba(0,0,0,0.2) 50%, transparent 51%), linear-gradient(45deg, transparent 49%, rgba(0,0,0,0.2) 50%, transparent 51%)",
        }}
      />
      <div
        className="absolute"
        style={{
          left: "50%",
          top: "55%",
          transform: "translate(-50%, -50%)",
          width: 12,
          height: 12,
          background: "radial-gradient(circle, #b94838 30%, #8a2a1c 100%)",
          borderRadius: "50%",
          boxShadow: "0 1px 2px rgba(0,0,0,0.4)",
        }}
      />
    </motion.div>
  );
}

function MemoryJar() {
  return (
    <div className="relative" style={{ width: 42, height: 58 }}>
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: 0, width: 24, height: 6, background: "#7a5a3a", borderRadius: 2 }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 6,
          width: 36,
          height: 50,
          background:
            "linear-gradient(180deg, rgba(220,235,240,0.55) 0%, rgba(180,210,220,0.7) 100%)",
          border: "1.5px solid rgba(255,255,255,0.6)",
          borderRadius: "6px 6px 12px 12px",
          backdropFilter: "blur(2px)",
          boxShadow: "inset -3px 0 8px rgba(0,0,0,0.1), 0 4px 10px rgba(0,0,0,0.4)",
          overflow: "hidden",
        }}
      >
        {/* memory slips */}
        {["#f5e0b8", "#e6c4d0", "#cfe0c4", "#f0d4a8"].map((c, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: 4 + i * 5,
              top: 14 + (i % 2) * 10,
              width: 14,
              height: 8,
              background: c,
              transform: `rotate(${-15 + i * 12}deg)`,
              boxShadow: "0 1px 1px rgba(0,0,0,0.2)",
            }}
            animate={{ y: [0, -1, 0] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

function MusicBox({ playing }: { playing: boolean }) {
  return (
    <div className="relative" style={{ width: 52, height: 44 }}>
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: 32,
          background: "linear-gradient(180deg, #8a5a36 0%, #5a3820 100%)",
          borderRadius: 3,
          boxShadow: "0 4px 10px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,220,160,0.2)",
        }}
      />
      <motion.div
        className="absolute"
        style={{
          top: -4,
          left: "50%",
          transformOrigin: "50% 100%",
          width: 28,
          height: 18,
          marginLeft: -14,
          background: "linear-gradient(180deg, #a07248 0%, #6a4626 100%)",
          borderRadius: "3px 3px 0 0",
        }}
        animate={{ rotateX: playing ? -55 : 0 }}
        transition={{ duration: 0.6 }}
      />
      {playing && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2"
          style={{ top: -16, fontSize: 12, color: "#f5e0b8" }}
          animate={{ y: [-2, -10, -2], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ♪
        </motion.div>
      )}
    </div>
  );
}

function Drawer() {
  return (
    <motion.div whileTap={{ y: 4 }} className="relative" style={{ width: 56, height: 38 }}>
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #6a4828 0%, #4a2e18 100%)",
          borderRadius: 3,
          boxShadow: "0 4px 10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,220,160,0.15)",
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: "50%",
          marginTop: -3,
          width: 8,
          height: 6,
          background: "#d4a84a",
          borderRadius: 2,
          boxShadow: "0 1px 2px rgba(0,0,0,0.4)",
        }}
      />
    </motion.div>
  );
}

function ClosedBook() {
  return (
    <div className="relative" style={{ width: 50, height: 38 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #7a3828 0%, #5a2418 60%, #3a1810 100%)",
          borderRadius: 2,
          boxShadow: "0 4px 10px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,220,160,0.15)",
        }}
      />
      <div
        className="absolute"
        style={{ left: 6, right: 6, top: 8, height: 1, background: "rgba(240,220,180,0.4)" }}
      />
      <div
        className="absolute"
        style={{ left: 6, right: 6, bottom: 8, height: 1, background: "rgba(240,220,180,0.4)" }}
      />
    </div>
  );
}

function Window({ dawn }: { dawn: number }) {
  return (
    <div className="relative" style={{ width: 56, height: 50 }}>
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(${110 + dawn * 145},${130 + dawn * 110},${180 - dawn * 30},0.95) 0%, rgba(${80 + dawn * 150},${100 + dawn * 130},${150 - dawn * 20},0.95) 100%)`,
          border: "2px solid #5a3820",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        {/* sun */}
        <motion.div
          className="absolute"
          style={{
            left: 28,
            top: 6,
            width: 12,
            height: 12,
            background: `radial-gradient(circle, rgba(255,240,180,${0.3 + dawn * 0.7}) 0%, transparent 70%)`,
            borderRadius: "50%",
          }}
        />
        {/* cross frame */}
        <div className="absolute left-1/2 top-0 bottom-0" style={{ width: 2, marginLeft: -1, background: "#5a3820" }} />
        <div className="absolute top-1/2 left-0 right-0" style={{ height: 2, marginTop: -1, background: "#5a3820" }} />
      </div>
    </div>
  );
}

function Cassette({ muted = false }: { muted?: boolean }) {
  return (
    <div
      className="relative"
      style={{
        width: 56,
        height: 36,
        background: "linear-gradient(180deg, #2c2418 0%, #1a1410 100%)",
        borderRadius: 3,
        boxShadow: "0 4px 8px rgba(0,0,0,0.5)",
        opacity: muted ? 0.7 : 1,
      }}
    >
      <div
        className="absolute inset-x-2 top-1"
        style={{ height: 14, background: "#e8d8b8", borderRadius: 1 }}
      />
      {[14, 32].map((x, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: x,
            bottom: 6,
            width: 10,
            height: 10,
            border: "1.5px solid #6a5840",
            borderRadius: "50%",
          }}
        />
      ))}
    </div>
  );
}

function Corkboard({
  photos,
  onChange,
}: {
  photos: (string | null)[];
  onChange: (i: number, v: string) => void;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  return (
    <div
      className="relative"
      style={{
        padding: 10,
        borderRadius: 6,
        background:
          "repeating-radial-gradient(circle at 30% 40%, #c69874 0 2px, #b88864 2px 4px), linear-gradient(135deg,#b88864,#9a6e48)",
        boxShadow: "0 10px 24px rgba(0,0,0,0.55), inset 0 0 0 6px #5a3820, inset 0 0 0 8px #3a2418",
      }}
    >
      <div className="grid grid-cols-4 gap-2">
        {photos.map((src, i) => (
          <div key={i} className="relative" style={{ transform: `rotate(${(i % 2 ? 4 : -4) + (i - 1)}deg)` }}>
            <button
              type="button"
              onClick={() => inputs.current[i]?.click()}
              className="block w-full"
              style={{
                background: "#fdfaf3",
                padding: "4px 4px 12px",
                boxShadow: "0 3px 6px rgba(0,0,0,0.4)",
              }}
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: "3 / 4", background: "#f5ecd8" }}>
                {src ? (
                  <img src={src} alt="" className="h-full w-full object-cover" />
                ) : (
                  <MiniPlaceholder seed={i} />
                )}
              </div>
            </button>
            <div
              className="absolute -top-1 left-1/2 -translate-x-1/2"
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: ["#b94838", "#3a6a8a", "#3a8a5a", "#8a6a3a"][i],
                boxShadow: "0 1px 2px rgba(0,0,0,0.5), inset -2px -2px 2px rgba(0,0,0,0.3)",
              }}
            />
            <input
              ref={(el) => {
                inputs.current[i] = el;
              }}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                onChange(i, URL.createObjectURL(f));
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniPlaceholder({ seed }: { seed: number }) {
  const variants = [
    { bg: "linear-gradient(135deg,#f6e2c8,#e9c4a0)", emoji: "🧸" },
    { bg: "linear-gradient(135deg,#e3ecd8,#bcd3a8)", emoji: "🌿" },
    { bg: "linear-gradient(135deg,#f0d8e0,#d9a8be)", emoji: "🌸" },
    { bg: "linear-gradient(135deg,#dfe6ee,#b0c0d4)", emoji: "🌙" },
  ];
  const v = variants[seed % variants.length];
  return (
    <div className="relative h-full w-full flex items-center justify-center" style={{ background: v.bg }}>
      <span style={{ fontSize: "1.4rem", filter: "saturate(0.85)" }}>{v.emoji}</span>
    </div>
  );
}

/* ---------- Modal contents ---------- */

function LetterContent() {
  return (
    <div>
      <div
        style={{
          fontFamily: "'Galada', cursive",
          fontSize: "1.15rem",
          color: "#3a2418",
          marginBottom: 8,
        }}
      >
        শুধু তোমার জন্য একটা ছোট্ট চিঠি
      </div>
      <div
        style={{
          fontFamily: "'Hind Siliguri', sans-serif",
          color: "#2d2418",
          fontSize: "0.95rem",
          lineHeight: 1.8,
        }}
      >
        {LETTER_LINES.map((l, i) => (
          <p key={i} className="mb-2" style={{ transform: `translateX(${(i % 3) * 3}px)` }}>
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

function MemoryContent({ text, onAnother }: { text: string; onAnother: () => void }) {
  return (
    <div className="text-center">
      <div style={{ fontFamily: "'Caveat', cursive", color: "#7a5a3a", fontSize: "0.95rem" }}>
        একটা স্মৃতি বেরিয়ে এলো বয়াম থেকে...
      </div>
      <motion.div
        key={text}
        initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
        animate={{ scale: 1, opacity: 1, rotate: -1 }}
        transition={{ duration: 0.6 }}
        className="my-5 inline-block px-5 py-4"
        style={{
          background: "#f5e0b8",
          fontFamily: "'Galada', cursive",
          fontSize: "1.3rem",
          color: "#3a2418",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        {text}
      </motion.div>
      <button
        type="button"
        onClick={onAnother}
        className="block mx-auto mt-2 px-4 py-2 rounded-full"
        style={{
          background: "rgba(90,58,42,0.85)",
          color: "#f5e4c8",
          fontFamily: "'Caveat', cursive",
          fontSize: "0.95rem",
        }}
      >
        আরেকটা স্মৃতি →
      </button>
    </div>
  );
}

function SecretContent({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'Galada', cursive",
          color: "#7a3a2a",
          fontSize: "1rem",
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: "'Hind Siliguri', sans-serif",
          color: "#2d2418",
          fontSize: "1.02rem",
          lineHeight: 1.7,
        }}
      >
        {body}
      </div>
    </div>
  );
}

function CassetteContent({
  url,
  audioRef,
  onUploadNew,
}: {
  url: string | null;
  audioRef: MutableRefObject<HTMLAudioElement | null>;
  onUploadNew: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="text-center">
      <div style={{ fontFamily: "'Galada', cursive", color: "#3a2418", fontSize: "1.05rem" }}>
        তোমার জন্য একটা ভয়েস
      </div>
      <div
        className="my-5 mx-auto"
        style={{
          width: 180,
          height: 110,
          background: "linear-gradient(180deg, #2c2418 0%, #1a1410 100%)",
          borderRadius: 8,
          position: "relative",
          boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
        }}
      >
        <div
          className="absolute inset-x-4 top-3"
          style={{ height: 30, background: "#e8d8b8", borderRadius: 2 }}
        />
        {[50, 130].map((x, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: x,
              bottom: 18,
              width: 30,
              height: 30,
              border: "3px solid #6a5840",
              borderRadius: "50%",
            }}
            animate={{ rotate: playing ? 360 : 0 }}
            transition={{ duration: 2, repeat: playing ? Infinity : 0, ease: "linear" }}
          >
            <div
              className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: 4, height: 4, background: "#8a7a5a", borderRadius: "50%" }}
            />
          </motion.div>
        ))}
      </div>
      {url ? (
        <>
          <audio
            ref={audioRef}
            src={url}
            onEnded={() => setPlaying(false)}
            style={{ display: "none" }}
          />
          <button
            type="button"
            onClick={() => {
              const a = audioRef.current;
              if (!a) return;
              if (playing) {
                a.pause();
                setPlaying(false);
              } else {
                a.play();
                setPlaying(true);
              }
            }}
            className="px-5 py-2 rounded-full"
            style={{
              background: "rgba(90,58,42,0.85)",
              color: "#f5e4c8",
              fontFamily: "'Caveat', cursive",
              fontSize: "1rem",
            }}
          >
            {playing ? "⏸ থামাও" : "▶ চালাও"}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={onUploadNew}
          className="px-5 py-2 rounded-full"
          style={{
            background: "rgba(90,58,42,0.85)",
            color: "#f5e4c8",
            fontFamily: "'Caveat', cursive",
            fontSize: "1rem",
          }}
        >
          ভয়েস আপলোড করো
        </button>
      )}
    </div>
  );
}

/* ---------- Ambient atmosphere ---------- */

function Curtain({ dawn }: { dawn: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        top: "8%",
        left: "4%",
        width: 60,
        height: 180,
        background:
          "linear-gradient(180deg, rgba(245,225,200,0.15) 0%, rgba(245,225,200,0.05) 100%)",
        filter: "blur(4px)",
        transformOrigin: "top center",
        opacity: 0.3 + dawn * 0.5,
      }}
      animate={{ rotate: [-1.5, 1.5, -1.5], skewX: [-2, 2, -2] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function DustMotes({ intensity }: { intensity: number }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            background: `rgba(255,230,180,${0.3 + intensity * 0.5})`,
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, (i % 2 ? 8 : -8), 0],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: 6 + (i % 5),
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}