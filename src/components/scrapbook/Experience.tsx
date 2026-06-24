import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { AudioController } from "./AudioController";
import { Book } from "./Book";
import { AmbientDesk } from "./AmbientDesk";
import { Intro } from "./Intro";
import { COVER_TITLE } from "./content";
import deskScene from "@/assets/desk-scene.jpg";
import bookClosed from "@/assets/book-closed.png";

type Stage = "intro" | "desk" | "opening" | "reading" | "ending";

export function Experience() {
  const [stage, setStage] = useState<Stage>("intro");
  const [key, setKey] = useState(0);

  useEffect(() => {
    // Preload large assets so they appear immediately when the intro finishes
    const img1 = new Image();
    img1.src = bookClosed;
    const img2 = new Image();
    img2.src = deskScene;
  }, []);

  const restart = () => {
    setStage("intro");
    setKey((k) => k + 1);
  };

  return (
    <div
      key={key}
      className="fixed inset-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, #2a1a10 0%, #14090a 60%, #06030a 100%)",
      }}
    >
      {/* Desk backdrop */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: stage === "desk" || stage === "intro" ? 1 : 1.35 }}
        transition={{ duration: 2.4, ease: [0.4, 0, 0.2, 1] }}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${deskScene})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter:
            stage === "reading"
              ? "brightness(0.45) blur(4px)"
              : stage === "intro"
                ? "brightness(0.18)"
                : "brightness(0.85)",
          transition: "filter 1.6s ease",
        }}
      />

      {/* Vignette + dust */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 55%, transparent 30%, rgba(0,0,0,0.55) 80%)" }} />
      <DustMotes />

      <AudioController active={stage !== "ending"} />

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            className="absolute inset-0"
          >
            <Intro onComplete={() => setStage("desk")} />
          </motion.div>
        )}

        {stage === "desk" && (
          <motion.div
            key="desk"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <motion.button
              type="button"
              onClick={() => {
                setStage("opening");
                setTimeout(() => setStage("reading"), 2400);
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
              style={{ width: "min(70vw, 280px)" }}
            >
              <img
                src={bookClosed}
                alt="A handmade scrapbook on a desk"
                className="w-full"
                style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.7))" }}
              />
              {/* candle flicker glow on book */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.4, 0.6, 0.45, 0.55, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  background: "radial-gradient(circle at 30% 50%, rgba(255,180,100,0.35), transparent 65%)",
                  mixBlendMode: "screen",
                }}
              />
            </motion.button>

            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mt-8 text-center px-6"
              style={{
                fontFamily: "'Galada', cursive",
                color: "#f5d8a8",
                fontSize: "1.1rem",
                textShadow: "0 1px 4px rgba(0,0,0,0.6)",
              }}
            >
              {COVER_TITLE}
            </motion.p>
            <motion.p
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="mt-3 text-center"
              style={{
                fontFamily: "'Caveat', cursive",
                color: "#e8c89a",
                fontSize: "0.95rem",
              }}
            >
              tap the book to open
            </motion.p>
          </motion.div>
        )}

        {stage === "opening" && (
          <motion.div
            key="opening"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
          >
            <motion.img
              src={bookClosed}
              alt=""
              initial={{ scale: 1, rotateY: 0 }}
              animate={{ scale: 1.6, rotateY: -50 }}
              transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
              style={{
                width: "min(70vw, 280px)",
                filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.7))",
                transformOrigin: "left center",
              }}
            />
          </motion.div>
        )}

        {stage === "reading" && (
          <motion.div
            key="reading"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0"
          >
            <Book onComplete={() => setStage("ending")} />
          </motion.div>
        )}

        {stage === "ending" && <AmbientDesk key="ending" onReplay={restart} />}
      </AnimatePresence>
    </div>
  );
}

function DustMotes() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            background: "rgba(255,220,170,0.5)",
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 6 + (i % 4),
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}