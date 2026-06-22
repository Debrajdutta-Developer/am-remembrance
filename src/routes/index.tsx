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
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ClientOnly fallback={<div style={{ background: "#0a0508", height: "100vh" }} />}>
      {() => <Experience />}
    </ClientOnly>
  );
}
