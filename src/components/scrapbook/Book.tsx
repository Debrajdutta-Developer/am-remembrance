import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { PageContent } from "./Page";
import {
  COVER_SUBTITLE,
  COVER_TITLE,
  ENDING_LINE_1,
  ENDING_LINE_2,
  FINAL_NOTE,
  PAGES,
} from "./content";
import { PageDecorations } from "./Decorations";
import pageTexture from "@/assets/page-texture.jpg";

const TOTAL = PAGES.length;

/* index 0 = inside cover (after open), 1..20 = scrapbook pages, 21 = final note, 22 = ending overlay */

export function Book({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [flipping, setFlipping] = useState(false);

  const max = TOTAL + 1; // pages + final note (index TOTAL = final note)

  const go = (dir: 1 | -1) => {
    if (flipping) return;
    const next = index + dir;
    if (next < 0) return;
    if (next > max) {
      onComplete();
      return;
    }
    window.dispatchEvent(new CustomEvent("scrapbook:flip"));
    setDirection(dir);
    setFlipping(true);
    setTimeout(() => {
      setIndex(next);
      setFlipping(false);
    }, 50);
  };

  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <div
        className="relative"
        style={{
          width: "min(94vw, 420px)",
          aspectRatio: "3 / 4",
          perspective: "1800px",
        }}
      >
        {/* Book base shadow */}
        <div
          className="absolute inset-0"
          style={{
            boxShadow: "0 30px 60px -10px rgba(0,0,0,0.65), 0 12px 30px rgba(0,0,0,0.4)",
            borderRadius: 6,
            background: "#3a2616",
            transform: "translateY(6px) scale(0.99)",
          }}
        />
        {/* Spine bulk */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(60,40,25,0.4) 0 6px, transparent 6px 100%)",
            borderRadius: 6,
          }}
        />

        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{
              rotateY: direction > 0 ? 0 : -160,
              opacity: direction > 0 ? 1 : 0.6,
              zIndex: 2,
            }}
            animate={{ rotateY: 0, opacity: 1, zIndex: 2 }}
            exit={{
              rotateY: direction > 0 ? -160 : 0,
              opacity: direction > 0 ? 0.6 : 0,
              zIndex: 1,
              transition: { duration: 0.85, ease: [0.4, 0, 0.2, 1] },
            }}
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              borderRadius: 6,
              boxShadow: "0 14px 40px rgba(0,0,0,0.5)",
              overflow: "hidden",
            }}
            onClick={(e) => {
              const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
              const x = e.clientX - rect.left;
              if (x < rect.width * 0.3) go(-1);
              else if (x > rect.width * 0.6) go(1);
            }}
          >
            {renderSpread(index)}

            {/* spine shadow on left edge */}
            <div
              className="absolute inset-y-0 left-0 pointer-events-none"
              style={{
                width: 30,
                background: "linear-gradient(90deg, rgba(0,0,0,0.35), transparent)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Nav hints */}
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full backdrop-blur disabled:opacity-20"
          style={{ background: "rgba(255,240,210,0.25)", color: "#f5e4c8", border: "1px solid rgba(240,220,180,0.3)" }}
          aria-label="Previous"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full backdrop-blur"
          style={{ background: "rgba(255,240,210,0.25)", color: "#f5e4c8", border: "1px solid rgba(240,220,180,0.3)" }}
          aria-label="Next"
        >
          ›
        </button>
      </div>
    </div>
  );

  function renderSpread(i: number) {
    if (i === 0) return <InsideCover />;
    if (i >= 1 && i <= TOTAL) {
      const page = PAGES[i - 1];
      return <PageContent page={page} total={TOTAL} />;
    }
    if (i === TOTAL + 1) return <FinalNotePage />;
    return null;
  }
}

function InsideCover() {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        backgroundImage: `url(${pageTexture})`,
        backgroundSize: "cover",
        backgroundColor: "#f5ecd8",
        boxShadow: "inset 0 0 60px rgba(80,55,30,0.18)",
      }}
    >
      <PageDecorations
        page={{
          id: 0,
          chapter: "",
          bengali: [],
          quote: "",
          illustration: "",
          caption: "",
          decorations: ["washi", "flower", "doodle", "stain"],
          accent: "#e8c8b0",
        }}
      />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
        <div
          style={{
            fontFamily: "'Galada', cursive",
            fontSize: "2.1rem",
            color: "#3a2418",
            lineHeight: 1.4,
            textShadow: "0 1px 2px rgba(120,80,40,0.2)",
          }}
        >
          {COVER_TITLE}
        </div>
        <div
          className="mt-4"
          style={{
            fontFamily: "'Hind Siliguri', sans-serif",
            color: "#5a4030",
            fontSize: "0.95rem",
            lineHeight: 1.7,
          }}
        >
          {COVER_SUBTITLE}
        </div>
        <div
          className="mt-10"
          style={{ fontFamily: "'Caveat', cursive", color: "#7a5a3a", fontSize: "1rem" }}
        >
          swipe or tap to turn the page →
        </div>
      </div>
    </div>
  );
}

function FinalNotePage() {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        backgroundImage: `url(${pageTexture})`,
        backgroundSize: "cover",
        backgroundColor: "#f5ecd8",
        boxShadow: "inset 0 0 60px rgba(80,55,30,0.18)",
      }}
    >
      <PageDecorations
        page={{
          id: 99,
          chapter: "",
          bengali: [],
          quote: "",
          illustration: "",
          caption: "",
          decorations: ["flower", "washi", "wash"],
          accent: "#e8c0c8",
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-center px-7 py-8">
        <div
          style={{
            fontFamily: "'Galada', cursive",
            fontSize: "1.3rem",
            color: "#3a2418",
            marginBottom: "1rem",
          }}
        >
          শেষ পাতা
        </div>
        <div
          style={{
            fontFamily: "'Hind Siliguri', sans-serif",
            color: "#2d2418",
            fontSize: "1.05rem",
            lineHeight: 1.85,
          }}
        >
          {FINAL_NOTE.bengali.map((line, i) => (
            <p key={i} className="mb-3" style={{ transform: `translateX(${(i % 3) * 4}px)` }}>
              {line}
            </p>
          ))}
        </div>
        <div
          className="mt-6 text-center"
          style={{ fontFamily: "'Caveat', cursive", color: "#7a5a3a", fontSize: "1rem" }}
        >
          {ENDING_LINE_2}
        </div>
        <div
          className="mt-3 text-center"
          style={{ fontFamily: "'Caveat', cursive", color: "#9a7a5a", fontSize: "0.85rem" }}
        >
          {ENDING_LINE_1}
        </div>
      </div>
    </div>
  );
}