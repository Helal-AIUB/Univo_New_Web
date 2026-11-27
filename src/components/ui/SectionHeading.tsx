"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, WordsReveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  cta,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  cta?: { label: string; href: string };
  align?: "left" | "center";
  id?: string;
}) {
  const centered = align === "center";
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 ${centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={centered ? "flex flex-col items-center" : ""}>
        {eyebrow && (
          <Reveal y={12}>
            <p className="eyebrow mb-4">{eyebrow}</p>
          </Reveal>
        )}
        <WordsReveal key={title} as="h2" text={title} className="h2 max-w-3xl" id={id} />
        {text && (
          <Reveal delay={0.15} y={16}>
            <p className={`lead text-soft mt-5 ${centered ? "mx-auto" : ""}`}>{text}</p>
          </Reveal>
        )}
      </div>
      {cta && (
        <Reveal delay={0.2} y={12} className="shrink-0">
          <Link href={cta.href} className="link-arrow">
            {cta.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
