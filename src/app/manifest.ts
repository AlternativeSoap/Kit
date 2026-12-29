import type { MetadataRoute } from "next";

/** Lets phones “Add to Home Screen” without turning Kit into a store app. */
export default function manifest(): MetadataRoute.Manifest {
  const base = process.env.GITHUB_PAGES === "true" ? "/Kit" : "";

  return {
    id: `${base}/`,
    name: "Kit",
    short_name: "Kit",
    description: "Find the tool you need. Search, open, calculate.",
    lang: "en",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    orientation: "any",
    background_color: "#121411",
    theme_color: "#fafaf8",
    categories: ["utilities", "productivity"],
    shortcuts: [
      {
        name: "Search",
        url: `${base}/`,
      },
      {
        name: "Library",
        url: `${base}/library`,
      },
      {
        name: "Settings",
        url: `${base}/settings`,
      },
    ],
    icons: [
      {
        src: `${base}/icons/icon-192`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${base}/icons/icon-512`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${base}/icons/icon-512`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
