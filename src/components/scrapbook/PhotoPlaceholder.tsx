import { useRef, useState } from "react";

export function PhotoPlaceholder({ tilt = -3, caption }: { tilt?: number; caption?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(null);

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
            background: src
              ? undefined
              : "linear-gradient(135deg,#d8c4b0 0%,#b89880 60%,#9a7a60 100%)",
          }}
        >
          {src ? (
            <img src={src} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                style={{
                  fontFamily: "'Caveat', cursive",
                  color: "#fdfaf3",
                  fontSize: "1.05rem",
                  textShadow: "0 1px 2px rgba(0,0,0,0.3)",
                }}
              >
                tap to add a photo
              </span>
            </div>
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