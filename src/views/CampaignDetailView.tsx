"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin, Sparkles, Tag } from "lucide-react";
import { campaigns, work } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";
import { Reveal, WordsReveal } from "@/components/ui/Reveal";
import { GradientMesh, Leaves, Rings } from "@/components/ui/Decor";
import { Gallery } from "@/components/gallery/Gallery";
import { CampaignCard } from "@/components/cards/CampaignCard";
import { Magnetic, Tilt } from "@/components/motion/Effects";

export function CampaignDetailView({ slug }: { slug: string }) {
  const all = useContent(campaigns);
  const c = all.items.find((x) => x.slug === slug)!;
  const L = all.detailLabels;
  const w = useContent(work);
  const catLabel = (id: string) => w.areas.find((x) => x.id === id)?.title ?? id;
  const others = all.items.filter((o) => o.slug !== slug).slice(0, 2);

  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 100]);
  const imgRot = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 6]);

  const facts = [
    { Icon: Tag, label: L.focus, value: catLabel(c.category) },
    { Icon: MapPin, label: L.where, value: c.location },
    { Icon: CalendarDays, label: L.when, value: c.date },
    { Icon: Sparkles, label: L.status, value: c.status },
  ].filter((f) => f.value);

  return (
    <article>
      <header ref={ref} className="theme-plum grain relative overflow-hidden pt-[calc(var(--nav-h)+3rem)] pb-20 lg:pt-[calc(var(--nav-h)+5rem)]">
        <GradientMesh />
        <Rings className="pointer-events-none absolute -left-40 top-0 w-[36rem] text-plum-300/25" strokeWidth={2} />
        <Leaves count={4} />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal y={10}>
              <Link href="/campaigns" className="link-arrow mb-8 text-sm text-lime">
                <ArrowLeft size={16} aria-hidden="true" />
                {L.back}
              </Link>
            </Reveal>
            <Reveal y={10} delay={0.05}>
              <p className="eyebrow mb-5">{c.subtitle}</p>
            </Reveal>
            <WordsReveal key={c.title} as="h1" text={c.title} className="h1" />
            <Reveal delay={0.25}>
              <p className="lead text-soft mt-6">{c.summary}</p>
            </Reveal>
          </div>
          <motion.div style={{ y: imgY, rotate: imgRot }}>
            <Reveal scale={0.85} y={0} delay={0.15}>
              <div className="hero-halo" aria-hidden="true" />
              <Tilt className="group mx-auto w-full max-w-md rounded-t-full" max={8}>
                <div className="relative aspect-square overflow-hidden shape-arch shadow-2xl ring-4 ring-lime/70">
                  <Image src={c.cover.src} alt={c.cover.alt} fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="img-cover kenburns" />
                </div>
              </Tilt>
            </Reveal>
          </motion.div>
        </div>
      </header>

      <div className="theme-lime relative overflow-hidden">
        <dl className="container-x grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={i} delay={i * 0.08} y={14} className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-plum-950 text-lime">
                <f.Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] opacity-70">{f.label}</dt>
                <dd className="font-bold">{f.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>

      <section className="section theme-sand">
        <div className="container-x grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6 text-lg leading-relaxed sm:text-xl">
            {c.body.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={i === 0 ? "font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl" : "text-soft"}>{p}</p>
              </Reveal>
            ))}
          </div>
          <aside className="space-y-6">
            {c.highlights.length > 0 && (
              <Reveal className="card p-7" x={30} y={0}>
                <h2 className="h3 mb-5">{L.highlights}</h2>
                <ul className="space-y-3">
                  {c.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-3 font-semibold">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-plum-500 to-forest-500" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {c.partners.length > 0 && (
              <Reveal delay={0.1} className="card p-7" x={30} y={0}>
                <h2 className="h3 mb-5">{L.partners}</h2>
                <ul className="flex flex-wrap gap-2">
                  {c.partners.map((p, i) => (
                    <li key={i} className="tag">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            <Reveal delay={0.2}>
              <Magnetic className="w-full">
                <Link href={L.ctaHref} className="btn btn-plum btn-shine w-full">
                  {L.cta}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </Magnetic>
            </Reveal>
          </aside>
        </div>
      </section>

      {c.gallery.length > 1 && (
        <section className="section theme-cream pt-0" aria-label={L.photos}>
          <div className="container-x">
            <Gallery items={c.gallery.map((g) => ({ ...g, caption: c.title }))} />
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section theme-sky" aria-labelledby="more-campaigns">
          <div className="container-x">
            <h2 id="more-campaigns" className="h2 mb-10">
              {L.more}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.1}>
                  <CampaignCard campaign={o} categoryLabel={catLabel(o.category)} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
