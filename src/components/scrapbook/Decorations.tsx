import type { ScrapbookPage } from "./content";

/* SVG sticker decorations rendered absolutely over a page */

export function WashiTape({ rotate = -8, top = "8px", left = "12%", color = "#a8c4d4" }: { rotate?: number; top?: string; left?: string; color?: string }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top,
        left,
        width: "92px",
        height: "26px",
        background: `repeating-linear-gradient(45deg, ${color}cc 0 8px, ${color}88 8px 16px)`,
        transform: `rotate(${rotate}deg)`,
        boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
        opacity: 0.85,
      }}
    />
  );
}

export function CoffeeStain({ top = "auto", bottom = "16px", right = "20px", size = 70 }: { top?: string; bottom?: string; right?: string; size?: number }) {
  return (
    <svg className="absolute pointer-events-none opacity-40" style={{ top, bottom, right, width: size, height: size }} viewBox="0 0 100 100">
      <ellipse cx="50" cy="50" rx="38" ry="36" fill="none" stroke="#8b6f4a" strokeWidth="3" />
      <ellipse cx="50" cy="50" rx="33" ry="32" fill="none" stroke="#a07a55" strokeWidth="1.5" opacity="0.6" />
      <circle cx="38" cy="40" r="1.5" fill="#8b6f4a" />
      <circle cx="62" cy="58" r="1" fill="#a07a55" />
    </svg>
  );
}

export function PressedFlower({ top = "16px", right = "18px", rotate = 12 }: { top?: string; right?: string; rotate?: number }) {
  return (
    <svg
      className="absolute pointer-events-none"
      style={{ top, right, width: 56, height: 56, transform: `rotate(${rotate}deg)`, opacity: 0.78 }}
      viewBox="0 0 100 100"
    >
      <g>
        {[0, 72, 144, 216, 288].map((a, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="30"
            rx="11"
            ry="20"
            fill={i % 2 ? "#c9a3b8" : "#b893a8"}
            transform={`rotate(${a} 50 50)`}
            opacity="0.85"
          />
        ))}
        <circle cx="50" cy="50" r="6" fill="#d4a84a" />
        <circle cx="50" cy="50" r="3" fill="#8a6a2a" />
      </g>
    </svg>
  );
}

export function PencilDoodle({ bottom = "20px", left = "16px" }: { bottom?: string; left?: string }) {
  return (
    <svg className="absolute pointer-events-none opacity-50" style={{ bottom, left, width: 70, height: 70 }} viewBox="0 0 100 100">
      <path d="M10 80 Q 25 60 35 75 T 55 70 T 80 60" stroke="#3d3024" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M20 50 q 5 -10 12 -2 q 7 8 0 14 q -7 6 -12 -2 q -5 -8 0 -10" stroke="#3d3024" strokeWidth="1" fill="none" />
      <path d="M60 30 l 4 -8 l 4 8 l -4 4 z" stroke="#3d3024" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function WatercolorWash({ color = "#c9d8c0", top = "30%", left = "10%", size = 180 }: { color?: string; top?: string; left?: string; size?: number }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top,
        left,
        width: size,
        height: size,
        background: `radial-gradient(circle at 40% 40%, ${color}66, ${color}22 40%, transparent 70%)`,
        filter: "blur(8px)",
        mixBlendMode: "multiply",
      }}
    />
  );
}

export function TornEdge({ side = "left" }: { side?: "left" | "right" | "bottom" }) {
  const positions = {
    left: { left: 0, top: 0, bottom: 0, width: 8, height: "100%" },
    right: { right: 0, top: 0, bottom: 0, width: 8, height: "100%" },
    bottom: { bottom: 0, left: 0, right: 0, width: "100%", height: 8 },
  } as const;
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        ...positions[side],
        background:
          "repeating-linear-gradient(90deg, transparent 0 4px, rgba(0,0,0,0.08) 4px 5px, transparent 5px 10px)",
        opacity: 0.4,
      }}
    />
  );
}

export function PageDecorations({ page }: { page: ScrapbookPage }) {
  const set = new Set(page.decorations);
  return (
    <>
      <WatercolorWash color={page.accent} top="0%" left="-10%" size={260} />
      <WatercolorWash color={page.accent} top="60%" left="60%" size={220} />
      {set.has("washi") && <WashiTape color={page.accent} rotate={-12} left="6%" top="-10px" />}
      {set.has("washi") && <WashiTape color="#d8c4a0" rotate={8} left="58%" top="-6px" />}
      {set.has("flower") && <PressedFlower top="14px" right="18px" rotate={-18} />}
      {set.has("flower") && <PressedFlower top="auto" right="auto" rotate={24} />}
      {set.has("doodle") && <PencilDoodle bottom="14px" left="14px" />}
      {set.has("stain") && <CoffeeStain bottom="20px" right="22px" size={64} />}
      {set.has("tape") && <WashiTape color="#e8c4b0" rotate={-4} left="40%" top="auto" />}
      <TornEdge side="bottom" />
    </>
  );
}