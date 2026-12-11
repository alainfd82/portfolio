import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Alain Fernández",
    description:
      "Portfolio of Alain Fernández Deroncere — Frontend Developer (React, Next.js, TypeScript).",
    start_url: "/es",
    display: "standalone",
    background_color: "#0b1220",
    theme_color: "#0b1220",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
