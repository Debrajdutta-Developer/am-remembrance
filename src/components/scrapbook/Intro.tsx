import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type Phase =
  | "dark"
  | "line1"
  | "gap1"
  | "line2"
  | "envelope"
  | "declined"
  | "opening"
  | "note"
  | "reveal";

interface IntroProps {
  onComplete: () => void;
}

const handwritten = {
  fontFamily: "'Galada', 'Hind Siliguri', cursive",
  color: "#f1d9b0",
  textShadow: "0 1px 6px rgba(0,0,0,0.7)",
  lineHeight: 1.6,
};

export function Intro({ onComplete }: IntroProps) {
  const [phase, setPhase] = useState<Phase>("dark");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const queue = (fn: () => void, ms: number) =>
      timers.push(setTimeout(fn, ms));

    if (phase === "dark") queue(() => setPhase("line1"), 3000);
    if (phase === "line1") queue(() => setPhase("gap1"), 5500);
    if (phase === "gap1") queue(() => setPhase("line2"), 1500);
    if (phase === "line2") queue(() => setPhase("envelope"), 5000);
    if (phase === "declined") queue(() => setPhase("envelope"), 4500);
    if (phase === "opening") queue(() => setPhase("note"), 2200);
    if (phase === "note") queue(() => setPhase("reveal"), 5000);
    if (phase === "reveal") queue(onComplete, 4500);

    return () => timers.forEach(clearTimeout);
  }, [phase, onComplete]);

  return (
    <div className="absolute inset-0 flex items-center justify-center px-6">
      {/* darkening overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "reveal" ? 0.35 : 0.9 }}
        transition={{ duration: 2.5 }}
        style={{ background: "#06030a" }}
      />

      <AnimatePresence mode="wait">
        {phase === "line1" && (
          <FadeLine key="l1" text="হয়তো এটা পড়ার ইচ্ছা তোমার এখন নেই..." />
        )}
        {phase === "line2" && (
          <FadeLine
            key="l2"
            text="তবুও... যদি মাত্র ২ মিনিট সময় দিতে পারো..."
          />
        )}
        {phase === "declined" && (
          <FadeLine key="dec" text="ঠিক আছে... তবুও আমি অপেক্ষা করবো।" />
        )}

        {(phase === "envelope" || phase === "opening") && (
          <motion.div
            key="env"
            initial={{ y: 220, opacity: 0, rotate: -4 }}
            animate={{
              y: 0,
              opacity: 1,
              rotate: 0,
              x: phase === "envelope" ? [0, -3, 3, -2, 2, 0] : 0,
            }}
            transition={{
              y: { duration: 2, ease: [0.4, 0, 0.2, 1] },
              opacity: { duration: 1.4 },
              x: {
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2.5,
                ease: "easeInOut",
              },
            }}
            className="relative flex flex-col items-center"
          >
            <Envelope opening={phase === "opening"} />
            {phase === "envelope" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 1.2 }}
                className="mt-8 flex gap-4"
              >
                <ChoiceButton onClick={() => setPhase("declined")}>
                  এখন না
                </ChoiceButton>
                <ChoiceButton primary onClick={() => setPhase("opening")}>
                  খুলে দেখি
                </ChoiceButton>
              </motion.div>
            )}
          </motion.div>
        )}

        {phase === "note" && (
          <motion.div
            key="note"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
            className="relative max-w-sm px-8 py-10 text-center"
            style={{
              background:
                "linear-gradient(180deg, #f3e3c2 0%, #e8d3a8 100%)",
              boxShadow:
                "0 30px 60px rgba(0,0,0,0.6), inset 0 0 40px rgba(120,80,40,0.15)",
              borderRadius: 4,
              transform: "rotate(-1.5deg)",
            }}
          >
            <p
              style={{
                fontFamily: "'Galada', cursive",
                color: "#3a2410",
                fontSize: "1.25rem",
                lineHeight: 1.8,
              }}
            >
              কিছু কথা মুখে বলতে পারিনি।
              <br />
              তাই লিখে রাখলাম।
            </p>
          </motion.div>
        )}

        {phase === "reveal" && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute bottom-24 left-0 right-0 text-center px-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.6 }}
              style={{
                ...handwritten,
                fontSize: "1.05rem",
              }}
            >
              পুরোটা পড়তে হবে না...
              <br />
              শুধু যতটুকু ইচ্ছা হয় ততটুকুই পড়ো।
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FadeLine({ text }: { text: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 1.6 } }}
      transition={{ duration: 2.2, ease: "easeOut" }}
      className="relative text-center max-w-md"
      style={{
        ...handwritten,
        fontSize: "1.2rem",
      }}
    >
      {text}
    </motion.p>
  );
}

function ChoiceButton({
  children,
  onClick,
  primary,
}: {
  children: React.ReactNode;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-5 py-2 transition-all active:scale-95"
      style={{
        fontFamily: "'Hind Siliguri', sans-serif",
        fontSize: "0.95rem",
        color: primary ? "#2a1808" : "#e8c89a",
        background: primary
          ? "linear-gradient(180deg, #e8c89a, #c9a06a)"
          : "transparent",
        border: primary
          ? "1px solid rgba(0,0,0,0.2)"
          : "1px solid rgba(232,200,154,0.4)",
        borderRadius: 2,
        boxShadow: primary
          ? "0 6px 18px rgba(0,0,0,0.5)"
          : "0 2px 8px rgba(0,0,0,0.3)",
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </button>
  );
}

function Envelope({ opening }: { opening: boolean }) {
  return (
    <div
      className="relative"
      style={{
        width: "min(78vw, 280px)",
        aspectRatio: "1.6 / 1",
        filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.7))",
      }}
    >
      {/* envelope body */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #d9b787 0%, #b8915f 60%, #8e6a3f 100%)",
          borderRadius: 3,
          boxShadow: "inset 0 0 30px rgba(60,30,10,0.4)",
        }}
      />
      {/* handwritten name */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          fontFamily: "'Galada', cursive",
          color: "#3a2410",
          fontSize: "1.1rem",
          opacity: opening ? 0 : 0.85,
          transition: "opacity 0.6s",
        }}
      >
        শুধু তোমার জন্য
      </div>
      {/* flap */}
      <motion.div
        initial={{ rotateX: 0 }}
        animate={{ rotateX: opening ? -170 : 0 }}
        transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
        className="absolute left-0 right-0 top-0"
        style={{
          height: "55%",
          transformOrigin: "top center",
          background:
            "linear-gradient(180deg, #c9a572 0%, #a5814f 100%)",
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}
      />
      {/* wax seal */}
      {!opening && (
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: 28,
            height: 28,
            background:
              "radial-gradient(circle at 30% 30%, #c14b3a, #6e1f15)",
            boxShadow:
              "0 2px 4px rgba(0,0,0,0.5), inset 0 -2px 4px rgba(0,0,0,0.4)",
          }}
        />
      )}
    </div>
  );
}