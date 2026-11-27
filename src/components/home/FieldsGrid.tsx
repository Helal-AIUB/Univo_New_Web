"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { toLocalDigits } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

type Field = { id: string; icon: string; title: string; tagline: string; accent: string; featured?: boolean };

/**
 * All fields of work as interactive tiles. A soft spotlight follows the
 * pointer across the grid; tiles lift and fill with colour on hover.
 * One column (icon beside text) on small phones, then 2 → 3 → 4 columns.
 */
export function FieldsGrid({
  fields,
  dark = false,
  more,
  anchors = false,
}: {
  fields: Field[];
  dark?: boolean;
  more?: { title: string; text: string; href: string };
  /** On the Our Work page: each tile gets an #id, and featured tiles jump to their deep-dive. */
  anchors?: boolean;
}) {
  const { lang } = useLanguage();

  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };

  return (
    <ul onPointerMove={onMove} className={`fields-grid ${dark ? "fields-dark" : ""}`}>
      {fields.map((f, i) => (
        <Reveal as="li" key={f.id} id={anchors ? f.id : undefined} className={anchors ? "scroll-mt-28" : undefined} y={24} scale={0.97} delay={(i % 4) * 0.06}>
          <TileLink href={anchors ? (f.featured ? `#focus-${f.id}` : "") : `/our-work#${f.id}`} className={`field-tile accent-${f.accent} group`}>
            <span className="field-num" aria-hidden="true">
              {toLocalDigits(String(i + 1).padStart(2, "0"), lang)}
            </span>
            <span className={`icon-bubble tone-${f.accent} field-icon`}>
              <Icon name={f.icon} size={24} />
            </span>
            <span className="field-body">
              <span className="field-title">{f.title}</span>
              <span className="field-tagline">{f.tagline}</span>
            </span>
            <ArrowUpRight size={18} className="field-arrow" aria-hidden="true" />
          </TileLink>
        </Reveal>
      ))}
      {more && (
        <Reveal as="li" y={24} className="field-more-item">
          <Link href={more.href} className="field-tile field-more group">
            <span className="field-body">
              <span className="field-title">{more.title}</span>
              <span className="field-tagline">{more.text}</span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-plum-950 text-lime transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={22} aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      )}
    </ul>
  );
}

function TileLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (!href) return <div className={`${className} field-static`}>{children}</div>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
