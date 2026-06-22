import { useRef, useState } from "react";

const DEFAULT_NOTES = [
  "একদিন এখানে আমাদের একটা ছবি থাকবে ❤️",
  "এই জায়গাটা আমাদের একটা স্মৃতি চায়",
  "তোমার হাসির জন্য জায়গা রেখে দিলাম",
  "এখানে তোমার সবচেয়ে প্রিয় মুহূর্তটা থাকবে",
];

function DefaultPlaceholderArt({ seed = 0, note }: { seed?: number; note?: string }) {
  // Pick variant deterministically by seed
  const variant = seed % 4;
  const palette =
    variant === 0
      ? { bg1: "#f6e2c8", bg2: "#e9c4a0", stroke: "#7a4a2a" }
      : variant === 1
        ? { bg1: "#e3ecd8", bg2: "#bcd3a8", stroke: "#4a6238" }
        : variant === 2
          ? { bg1: "#f0d8e0", bg2: "#d9a8be", stroke: "#7a3e58" }
          : { bg1: "#dfe6ee", bg2: "#b0c0d4", stroke: "#3a4a64" };

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 35% 30%, ${palette.bg1} 0%, ${palette.bg2} 80%)`,
      }}
    >
      {/* watercolor wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 70% 80%, rgba(255,255,255,0.5), transparent 60%), radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35), transparent 50%)",
          filter: "blur(6px)",
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 120 90"
        preserveAspectRatio="xMidYMid slice"
      >
        {variant === 0 && (
          <g stroke={palette.stroke} strokeWidth="0.6" fill="none" opacity="0.7">
            {/* teddy */}
            <circle cx="60" cy="50" r="14" fill="#c9a37a" />
            <circle cx="50" cy="38" r="5" fill="#c9a37a" />
            <circle cx="70" cy="38" r="5" fill="#c9a37a" />
            <circle cx="56" cy="48" r="1" fill={palette.stroke} />
            <circle cx="64" cy="48" r="1" fill={palette.stroke} />
            <path d="M57 54 Q60 56 63 54" />
            <path d="M46 70 Q60 80 74 70" />
          </g>
        )}
        {variant === 1 && (
          <g stroke={palette.stroke} strokeWidth="0.5" fill="none" opacity="0.75">
            {/* hills + sun */}
            <circle cx="90" cy="22" r="8" fill="#f6d28a" />
            <path d="M0 60 Q30 40 60 55 T 120 50 L120 90 L0 90 Z" fill="#a8c08a" opacity="0.8" />
            <path d="M0 72 Q40 56 80 70 T 120 68 L120 90 L0 90 Z" fill="#7a9468" opacity="0.7" />
            <path d="M20 78 l2 -6 l2 6 z M70 80 l2 -6 l2 6 z" fill={palette.stroke} />
          </g>
        )}
        {variant === 2 && (
          <g opacity="0.85">
            {/* pressed flowers */}
            {[
              [30, 35],
              [80, 28],
              [55, 60],
              [95, 65],
              [25, 70],
            ].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse
                    key={a}
                    cx="0"
                    cy="-5"
                    rx="2.2"
                    ry="4"
                    fill={i % 2 ? "#c98aa8" : "#e6a8c0"}
                    transform={`rotate(${a})`}
                  />
                ))}
                <circle r="1.4" fill="#d4a84a" />
              </g>
            ))}
          </g>
        )}
        {variant === 3 && (
          <g stroke={palette.stroke} strokeWidth="0.5" fill="none" opacity="0.75">
            {/* moon + stars */}
            <circle cx="90" cy="25" r="9" fill="#f5ecd8" />
            <circle cx="86" cy="22" r="7.5" fill={palette.bg2} />
            {[
              [20, 20],
              [40, 30],
              [60, 18],
              [30, 50],
              [70, 55],
              [15, 70],
            ].map(([x, y], i) => (
              <path
                key={i}
                d={`M${x} ${y - 2} l1 2 l2 1 l-2 1 l-1 2 l-1 -2 l-2 -1 l2 -1 z`}
                fill="#f5ecd8"
                stroke="none"
              />
            ))}
            <path d="M0 78 Q40 70 80 78 T 120 76 L120 90 L0 90 Z" fill={palette.stroke} opacity="0.4" />
          </g>
        )}
      </svg>
      {/* handwritten note */}
      <div
        className="absolute inset-x-2 bottom-1 text-center"
        style={{
          fontFamily: "'Hind Siliguri', sans-serif",
          color: palette.stroke,
          fontSize: "0.72rem",
          textShadow: "0 1px 2px rgba(255,255,255,0.6)",
          lineHeight: 1.3,
        }}
      >
        {note}
      </div>
    </div>
  );
}

export function PhotoPlaceholder({
  tilt = -3,
  caption,
  seed = 0,
  defaultNote,
}: {
  tilt?: number;
  caption?: string;
  seed?: number;
  defaultNote?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const note = defaultNote || DEFAULT_NOTES[seed % DEFAULT_NOTES.length];

  return (
    <div
      className="relative mx-auto my-2 select-none"
      style={{
        width: "78%",
        transform: `rotate(${tilt}deg)`,
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          inputRef.current?.click();
        }}
        className="block w-full"
        style={{
          background: "#fdfaf3",
          padding: "10px 10px 28px",
          boxShadow:
            "0 2px 1px rgba(0,0,0,0.05), 0 6px 14px rgba(60,40,20,0.18), inset 0 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            aspectRatio: "4 / 3",
            background: src ? undefined : "#f5ecd8",
          }}
        >
          {src ? (
            <img src={src} alt="" className="h-full w-full object-cover" />
          ) : (
            <DefaultPlaceholderArt seed={seed} note={note} />
          )}
          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 30px rgba(0,0,0,0.18)" }} />
        </div>
        <div
          className="text-center mt-1"
          style={{ fontFamily: "'Caveat', cursive", color: "#5a4a36", fontSize: "1rem" }}
        >
          {caption || "একটা স্মৃতি — তোমার জন্য"}
        </div>
      </button>
      {/* corner tape */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -8,
          left: 12,
          width: 50,
          height: 18,
          background: "rgba(220,210,190,0.75)",
          transform: "rotate(-12deg)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: -6,
          right: 14,
          width: 50,
          height: 18,
          background: "rgba(220,210,190,0.75)",
          transform: "rotate(10deg)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
        }}
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const url = URL.createObjectURL(file);
          setSrc(url);
        }}
      />
    </div>
  );
}