import { motion } from "framer-motion";
import { ENDING_LINE_1, ENDING_LINE_2 } from "./content";

export function FinalScene({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2.5 }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6"
      style={{
        background:
          "radial-gradient(circle at 50% 30%, #fde7c8 0%, #f4d4a8 35%, #d8a878 70%, #4a3220 100%)",
      }}
    >
      {/* sun beam */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.55, scale: 1 }}
        transition={{ delay: 0.6, duration: 3 }}
        className="absolute"
        style={{
          top: "-20%",
          left: "20%",
          width: "60%",
          height: "120%",
          background: "radial-gradient(ellipse at center, #fff5dc 0%, #f4d4a8 30%, transparent 60%)",
          filter: "blur(20px)",
        }}
      />

      {/* drifting paper hearts */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          initial={{
            y: "110vh",
            x: `${10 + i * 14}%`,
            opacity: 0,
            rotate: -20 + i * 10,
          }}
          animate={{
            y: "-20vh",
            opacity: [0, 0.85, 0.85, 0],
            rotate: 30,
          }}
          transition={{
            duration: 12 + i * 1.5,
            delay: 1 + i * 1.2,
            repeat: Infinity,
            repeatDelay: i,
            ease: "linear",
          }}
          style={{ fontSize: "1.4rem", filter: "drop-shadow(0 2px 3px rgba(120,60,40,0.25))" }}
        >
          ❤
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="relative z-10 text-center max-w-md"
      >
        <p
          style={{
            fontFamily: "'Galada', cursive",
            fontSize: "1.1rem",
            color: "#3a2418",
            lineHeight: 1.7,
          }}
        >
          {ENDING_LINE_1}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5, duration: 2 }}
        className="relative z-10 mt-10 text-center"
      >
        <p
          style={{
            fontFamily: "'Galada', cursive",
            fontSize: "1.5rem",
            color: "#2d1a0e",
            lineHeight: 1.5,
          }}
        >
          {ENDING_LINE_2}
        </p>
      </motion.div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 8, duration: 1.5 }}
        onClick={onReplay}
        className="relative z-10 mt-12 px-6 py-3 rounded-full"
        style={{
          background: "rgba(60,40,20,0.85)",
          color: "#f5e4c8",
          fontFamily: "'Caveat', cursive",
          fontSize: "1.1rem",
          border: "1px solid rgba(240,220,180,0.3)",
        }}
      >
        আবার পড়ো ↺
      </motion.button>
    </motion.div>
  );
}