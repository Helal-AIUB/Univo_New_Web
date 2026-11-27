import type { MetadataRoute } from "next";
import { campaigns, events, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.lastUpdated;
  const pages = ["", "/about", "/our-work", "/campaigns", "/events", "/team", "/gallery", "/contact", "/donate"];

  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...campaigns.items.map((c) => ({
      url: `${site.url}/campaigns/${c.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...events.items.map((e) => ({
      url: `${site.url}/events/${e.slug}`,
      lastModified,
      changeFrequency: e.status === "upcoming" ? ("weekly" as const) : ("yearly" as const),
      priority: e.status === "upcoming" ? 0.9 : 0.5,
    })),
  ];
}
