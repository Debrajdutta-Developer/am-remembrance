import { PageDecorations } from "./Decorations";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import type { ScrapbookPage } from "./content";
import pageTexture from "@/assets/page-texture.jpg";

export function PageContent({ page, total }: { page: ScrapbookPage; total: number }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        backgroundImage: `url(${pageTexture})`,
        backgroundSize: "cover",
        backgroundBlendMode: "multiply",
        backgroundColor: "#f5ecd8",
        boxShadow: "inset 0 0 60px rgba(80,55,30,0.18), inset 0 0 0 1px rgba(120,90,55,0.15)",
      }}
    >
      <PageDecorations page={page} />

      <div
        className="relative z-10 flex h-full flex-col px-5 py-6"
        style={{ color: "#3a2e22" }}
      >
        <div className="flex items-baseline justify-between">
          <span
            style={{ fontFamily: "'Galada', cursive", fontSize: "0.95rem", color: "#7a5a3a" }}
          >
            {page.chapter}
          </span>
          <span
            style={{ fontFamily: "'Caveat', cursive", color: "#7a5a3a", fontSize: "0.95rem" }}
          >
            {page.id} / {total}
          </span>
        </div>

        <div className="mt-3 flex flex-1 flex-col">
          <div
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontWeight: 500,
              lineHeight: 1.7,
              fontSize: "1.05rem",
              color: "#2d2418",
              textShadow: "0 0 1px rgba(120,90,55,0.15)",
            }}
          >
            {page.bengali.map((line, i) => (
              <p key={i} className="mb-2" style={{ transform: `translateX(${i % 2 ? 4 : 0}px)` }}>
                {line}
              </p>
            ))}
          </div>

          <div
            className="my-3 self-center text-5xl"
            style={{ filter: "drop-shadow(0 2px 3px rgba(60,40,20,0.25)) saturate(0.85)" }}
          >
            {page.illustration}
          </div>

          {page.photo && (
            <PhotoPlaceholder
              tilt={page.id % 2 ? -3 : 3}
              caption={page.caption}
              seed={page.id}
            />
          )}

          <div className="mt-auto pt-3">
            <div
              style={{
                fontFamily: "'Galada', cursive",
                fontSize: "0.95rem",
                color: "#5a3a2a",
                lineHeight: 1.6,
                borderTop: "1px dashed rgba(122,90,58,0.4)",
                paddingTop: "0.6rem",
                fontStyle: "italic",
              }}
            >
              "{page.quote}"
            </div>
            {!page.photo && (
              <div
                className="mt-2 text-center"
                style={{ fontFamily: "'Caveat', cursive", color: "#7a5a3a", fontSize: "0.9rem" }}
              >
                {page.caption}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}