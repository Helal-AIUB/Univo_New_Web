import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName.en,
    short_name: site.name,
    description: site.description.en,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ea",
    theme_color: "#24103a",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
