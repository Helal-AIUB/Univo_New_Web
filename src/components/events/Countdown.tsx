"use client";

import { useEffect, useState } from "react";
import { events } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Live countdown to an event date (YYYY-MM-DD, local midnight).
 * Renders nothing for free-text dates or once the day has arrived.
 * The clock starts after the page loads, so it never causes a hydration mismatch.
 */
export function Countdown({ date, light = false, className = "" }: { date: string; light?: boolean; className?: string }) {
  const L = useContent(events.labels);
  const { lang } = useLanguage();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m || now === null) return null;
  const left = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime() - now;
  if (left <= 0) return null;

  const s = Math.floor(left / 1000);
  const parts = [
    { value: Math.floor(s / 86400), label: L.days },
    { value: Math.floor((s % 86400) / 3600), label: L.hours },
    { value: Math.floor((s % 3600) / 60), label: L.minutes },
    { value: s % 60, label: L.seconds },
  ];

  return (
    <div className={`${light ? "count-light" : ""} ${className}`} role="timer" aria-label={`${L.startsIn}: ${parts[0].value} ${L.days}`}>
      <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] opacity-70">{L.startsIn}</p>
      <div className="flex gap-2" aria-hidden="true">
        {parts.map((p) => (
          <div key={p.label} className="count-box">
            <span className="count-num">{toLocalDigits(String(p.value).padStart(2, "0"), lang)}</span>
            <span className="count-label">{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
