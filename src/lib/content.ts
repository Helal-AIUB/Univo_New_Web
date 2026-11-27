/**
 * Content layer — raw bilingual JSON from /data plus typed helpers.
 * Client views call `useContent(x)` (see LanguageProvider) to get the
 * active language; server code (SEO metadata) uses `localize(x, "en")`.
 */
import type { Metadata } from "next";
import siteJson from "@data/site.json";
import uiJson from "@data/ui.json";
import homeJson from "@data/home.json";
import aboutJson from "@data/about.json";
import workJson from "@data/work.json";
import campaignsJson from "@data/campaigns.json";
import eventsJson from "@data/events.json";
import teamJson from "@data/team.json";
import galleryJson from "@data/gallery.json";
import donateJson from "@data/donate.json";
import contactJson from "@data/contact.json";
import { localize, type Localized } from "./i18n";

export const site = siteJson;
export const ui = uiJson;
export const home = homeJson;
export const about = aboutJson;
export const work = workJson;
export const campaigns = campaignsJson;
export const team = teamJson;
export const gallery = galleryJson;
export const donate = donateJson;
export const contact = contactJson;

/* ---------- Events ----------
 * Each entry in data/events.json → items may leave out any optional field;
 * normalizeEvent() fills the gaps, so a new event never breaks the build.
 */
type Pair = { en: string; bn: string };
const EMPTY: Pair = { en: "", bn: "" };
type PhotoRaw = { src: string; width: number; height: number; focus?: string; alt?: Pair };
type EventRaw = {
  slug: string;
  status?: string;
  featured?: boolean;
  category?: Pair;
  title: Pair;
  summary?: Pair;
  date?: string;
  endDate?: string;
  time?: Pair;
  location?: Pair;
  mapQuery?: string;
  details?: Pair[];
  highlights?: Pair[];
  schedule?: { time?: Pair; title?: Pair }[];
  registration?: { open?: boolean; formUrl?: string; embed?: boolean; deadline?: string; fee?: Pair; seats?: Pair; note?: Pair };
  image: PhotoRaw;
  gallery?: PhotoRaw[];
  link?: string;
};

function normalizeEvent(e: EventRaw) {
  const r = e.registration ?? {};
  const photo = (p: PhotoRaw) => ({ src: p.src, width: p.width, height: p.height, focus: p.focus ?? "center", alt: p.alt ?? e.title });
  return {
    slug: e.slug,
    status: e.status === "upcoming" ? ("upcoming" as const) : ("past" as const),
    featured: e.featured === true,
    category: e.category ?? EMPTY,
    title: e.title,
    summary: e.summary ?? EMPTY,
    date: e.date ?? "TBC",
    endDate: e.endDate ?? "",
    time: e.time ?? EMPTY,
    location: e.location ?? EMPTY,
    mapQuery: e.mapQuery ?? "",
    details: e.details ?? [],
    highlights: e.highlights ?? [],
    schedule: (e.schedule ?? []).map((s) => ({ time: s.time ?? EMPTY, title: s.title ?? EMPTY })),
    registration: {
      open: r.open === true,
      formUrl: (r.formUrl ?? "").trim(),
      embed: r.embed !== false,
      deadline: r.deadline ?? "",
      fee: r.fee ?? EMPTY,
      seats: r.seats ?? EMPTY,
      note: r.note ?? EMPTY,
    },
    image: photo(e.image),
    gallery: (e.gallery ?? []).map(photo),
    link: e.link ?? "",
  };
}

const isIso = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d);
/** Upcoming: soonest first. Past: most recent first. Free-text dates keep their JSON order at the end. */
function sortEvents<T extends { status: string; date: string }>(list: T[]): T[] {
  const dated = (s: string) => list.filter((e) => e.status === s && isIso(e.date));
  const loose = (s: string) => list.filter((e) => e.status === s && !isIso(e.date));
  return [
    ...dated("upcoming").sort((a, b) => a.date.localeCompare(b.date)),
    ...loose("upcoming"),
    ...dated("past").sort((a, b) => b.date.localeCompare(a.date)),
    ...loose("past"),
  ];
}

export const events = {
  ...eventsJson,
  items: sortEvents((eventsJson.items as unknown as EventRaw[]).filter((e) => e && e.slug && e.title && e.image).map(normalizeEvent)),
};
export const eventSlugs = () => events.items.map((e) => e.slug);

/** A finished event with no date yet shows no date at all (never "coming soon"). */
export const hasKnownDate = (e: { status: string; date: string }) => e.status === "upcoming" || e.date !== "TBC";

/** Registration state shown on cards and pages. */
export function registrationState(e: { status: string; registration: { open: boolean; formUrl: string } }): "open" | "soon" | "closed" | "none" {
  if (e.status !== "upcoming") return "none";
  if (e.registration.open && e.registration.formUrl) return "open";
  if (e.registration.open) return "soon";
  return e.registration.formUrl ? "closed" : "none";
}

/** Google Forms can be shown inside the page; other links (incl. forms.gle short links) open in a new tab. */
export function embeddableFormUrl(url: string): string {
  if (!/^https:\/\/docs\.google\.com\/forms\//.test(url)) return "";
  const clean = url.split("#")[0].split("?")[0].replace(/\/(edit|prefill)$/, "/viewform");
  return `${clean}?embedded=true`;
}

/* ---------- Localized types ---------- */
export type SiteL = Localized<typeof siteJson>;
export type UiL = Localized<typeof uiJson>;
export type CampaignL = Localized<(typeof campaignsJson)["items"][number]>;
export type EventL = Localized<(typeof events)["items"][number]>;
export type EventLabelsL = Localized<(typeof eventsJson)["labels"]>;
export type MemberL = Localized<(typeof teamJson)["members"][number]>;

export type ImageData = { src: string; width: number; height: number; alt: string; focus?: string };

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | string;
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
};
export type FormConfig = {
  key: string;
  submit: string;
  success: string;
  fields: FormField[];
};

/* ---------- Helpers ---------- */
export const campaignSlugs = () => campaigns.items.map((c) => c.slug);
export const needsConfirm = (value?: string) => !!value && value.includes("[CONFIRM");

export function socialUrl(platform: string): string {
  return site.socials.find((s) => s.platform === platform)?.url ?? "";
}

/* ---------- SEO (always English, the default language) ---------- */
export function pageMetadata(
  seoRaw: { title: { en: string; bn: string }; description: { en: string; bn: string } },
  path: string,
  imageRaw?: { src: string; width: number; height: number; alt: string | { en: string; bn: string } },
): Metadata {
  const seo = localize(seoRaw, "en");
  const img = imageRaw ? localize(imageRaw, "en") : site.ogImage;
  const alt = typeof img.alt === "string" ? img.alt : "";
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${seo.title} | ${site.name}`,
      description: seo.description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      alternateLocale: ["bn_BD"],
      images: [{ url: img.src, width: img.width, height: img.height, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${seo.title} | ${site.name}`,
      description: seo.description,
      images: [img.src],
    },
  };
}
