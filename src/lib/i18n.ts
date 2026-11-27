/**
 * Bilingual content engine.
 * Any object in /data shaped exactly like { "en": ..., "bn": ... } is a
 * translatable value. `localize(data, lang)` walks the data and swaps each
 * pair for the chosen language, keeping everything else (images, links) as is.
 */
export type Lang = "en" | "bn";
export const LANGS: Lang[] = ["en", "bn"];

/** Type-level mirror of localize(): { en: X; bn: X } → X, recursively. */
export type Localized<T> = T extends { en: infer E; bn: unknown }
  ? Localized<E>
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

function isPair(v: unknown): v is { en: unknown; bn: unknown } {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length === 2 && keys.includes("en") && keys.includes("bn");
}

/* "[CONFIRM WITH UNIVO …]" notes in /data are reminders for the team: visible while
   developing, removed from the live site (a value that was only a note becomes empty). */
const HIDE_NOTES = process.env.NODE_ENV === "production";
const NOTE = /\s*\[CONFIRM[^\]]*\]/g;

export function localize<T>(data: T, lang: Lang): Localized<T> {
  const walk = (v: unknown): unknown => {
    if (HIDE_NOTES && typeof v === "string" && v.includes("[CONFIRM")) return v.replace(NOTE, "").trim();
    if (isPair(v)) {
      const chosen = v[lang];
      // Fall back to English when a Bangla value is left empty.
      return walk(chosen === "" || chosen == null ? v.en : chosen);
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, val] of Object.entries(v)) if (!k.startsWith("_")) out[k] = walk(val);
      return out;
    }
    return v;
  };
  return walk(data) as Localized<T>;
}

/* ---------- Numbers & dates ---------- */
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export const toLocalDigits = (value: string | number, lang: Lang) =>
  lang === "bn" ? String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]) : String(value);

export const formatNumber = (n: number, lang: Lang) => toLocalDigits(n.toLocaleString("en-US"), lang);

const MONTHS: Record<Lang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  bn: ["জানু", "ফেব্রু", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টে", "অক্টো", "নভে", "ডিসে"],
};

/** Parses YYYY-MM-DD without timezone shifts. Returns null for free text like "2025" or "TBC". */
export function parseDate(value: string, lang: Lang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  return {
    year: toLocalDigits(m[1], lang),
    shortYear: toLocalDigits(m[1].slice(2), lang),
    month: MONTHS[lang][Number(m[2]) - 1],
    day: toLocalDigits(Number(m[3]), lang),
  };
}

export function formatDateRange(start: string, end: string | undefined, lang: Lang) {
  const a = parseDate(start, lang);
  if (!a) return start === "TBC" && lang === "bn" ? "শিগগিরই জানানো হবে" : toLocalDigits(start, lang);
  const b = end ? parseDate(end, lang) : null;
  if (!b) return `${a.day} ${a.month} ${a.year}`;
  if (a.month === b.month && a.year === b.year) return `${a.day}–${b.day} ${a.month} ${a.year}`;
  return `${a.day} ${a.month} – ${b.day} ${b.month} ${b.year}`;
}
