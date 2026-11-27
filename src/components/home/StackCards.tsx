"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMediaQuery } from "@/components/motion/useReducedMotion";
import { ArrowUpRight, Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { toLocalDigits } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

/* Cards pin only when the screen is big enough to show a whole card. Keep in step with .stack-slot in globals.css. */
const PINNED = "(min-width: 768px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

type Area = {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  points: string[];
  image: { src: string; alt: string };
  accent: string;
};

const BG: Record<string, string> = {
  lime: "linear-gradient(135deg, #1d5a3a 0%, #0d2c1d 100%)",
  sky: "linear-gradient(135deg, #2a3f7a 0%, #1a1f4a 100%)",
  sand: "linear-gradient(135deg, #6b3a1f 0%, #2a1408 100%)",
  plum: "linear-gradient(135deg, #5c2a7f 0%, #2a0f42 100%)",
};

/** Focus-area cards that pin and stack on top of each other while scrolling. */
export function StackCards({ areas }: { areas: Area[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative">
      {areas.map((a, i) => (
        <StackCard key={a.id} area={a} index={i} total={areas.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function StackCard({ area, index, total, progress }: { area: Area; index: number; total: number; progress: MotionValue<number> }) {
  const pinned = useMediaQuery(PINNED);
  const { lang } = useLanguage();
  const start = index / total;
  const targetScale = 1 - (total - index - 1) * 0.05;
  const scale = useTransform(progress, [start, 1], pinned ? [1, targetScale] : [1, 1]);
  const imgScale = useTransform(progress, [start - 0.25, start + 0.1], pinned ? [1.25, 1] : [1, 1]);

  return (
    // Pinned stacking on roomy screens; simple stacked cards on phones and short (landscape) screens.
    <div className="stack-slot" style={{ top: `${index * 22}px` }}>
      <motion.article
        id={`stack-${area.id}`}
        style={{ scale, background: BG[area.accent] ?? BG.sand, transformOrigin: "top center" }}
        className="stack-card relative grid w-full overflow-hidden rounded-[2rem] text-cream shadow-2xl md:grid-cols-[1.1fr_1fr]"
      >
        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:gap-10 sm:p-12">
          <div className="flex items-center justify-between">
            <span className={`icon-bubble tone-${area.accent === "plum" ? "lime" : area.accent}`}>
              <Icon name={area.icon} size={26} />
            </span>
            <span className="font-display text-6xl font-extrabold text-white/10 sm:text-8xl" aria-hidden="true">
              {toLocalDigits(`0${index + 1}`, lang)}
            </span>
          </div>
          <div>
            <h3 className="h2">{area.title}</h3>
            <p className="mt-4 max-w-md text-lg text-cream/80">{area.tagline}</p>
            <ul className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-3">
              {area.points.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-plum-950">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Link href={`/our-work#focus-${area.id}`} className="link-arrow self-start text-lime">
            {area.title}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="relative min-h-48 overflow-hidden sm:min-h-72 md:min-h-full">
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image src={area.image.src} alt={area.image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="img-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent md:from-black/40" />
        </div>
      </motion.article>
    </div>
  );
}
