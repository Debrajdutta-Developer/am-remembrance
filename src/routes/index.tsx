import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { Experience } from "@/components/scrapbook/Experience";
import "@fontsource/galada/400.css";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/600.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "রাগ কোরো না প্লিজ... — A Scrapbook Apology" },
      {
        name: "description",
        content:
          "একটা হাতে বানানো স্ক্র্যাপবুক — তোমার জন্য। A handmade Bengali scrapbook apology, page by page.",
      },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" },
      { property: "og:title", content: "রাগ কোরো না প্লিজ..." },
      {
        property: "og:description",
        content: "An intimate handmade scrapbook — for the one you can't stop thinking about.",
      },
      { property: "og:url", content: "https://am-remembrance.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://am-remembrance.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "A Scrapbook Apology",
          url: "https://am-remembrance.lovable.app/",
          inLanguage: "bn",
          description:
            "An intimate handmade Bengali scrapbook apology — a cinematic interactive keepsake.",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <h1 className="sr-only">রাগ কোরো না প্লিজ... — A Scrapbook Apology</h1>
      <main>
        <ClientOnly fallback={<div style={{ background: "#0a0508", height: "100vh" }} />}>
          <Experience />
        </ClientOnly>
      </main>
    </>
  );
}
