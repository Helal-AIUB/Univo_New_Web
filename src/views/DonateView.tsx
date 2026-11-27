"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Landmark, ShieldCheck, Smartphone } from "lucide-react";
import { donate, site, work, type FormConfig } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage, useUI } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { DynamicForm } from "@/components/forms/DynamicForm";
import { CopyButton, Magnetic, Tilt } from "@/components/motion/Effects";

export function DonateView() {
  const d = useContent(donate);
  const w = useContent(work);
  const s = useContent(site);
  const ui = useUI();
  const { lang } = useLanguage();
  const m = d.methods.mobile;
  const b = d.methods.bank;

  return (
    <>
      <PageHero eyebrow={d.hero.eyebrow} title={d.hero.title} text={d.hero.text} image={d.hero.image}>
        <nav aria-label={d.methods.title} className="flex flex-wrap gap-3">
          {d.hero.jumpLinks.map((j) => (
            <a key={j.href} href={j.href} className="btn btn-ghost btn-sm">
              <Icon name={j.icon} size={16} />
              {j.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* ---------- Ways to give ---------- */}
      <section className="section theme-sand" aria-labelledby="ways">
        <div className="container-x">
          <SectionHeading id="ways" eyebrow={d.methods.eyebrow} title={d.methods.title} />
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Mobile banking */}
            <Reveal y={60}>
              <Tilt className="group h-full rounded-[var(--radius-card)]" max={6}>
                <article id={m.id} className="card relative h-full scroll-mt-28 overflow-hidden p-8 sm:p-10">
                  <Rings className="pointer-events-none absolute -right-24 -top-24 w-80 text-plum-100" />
                  <div className="relative flex items-center gap-4">
                    <span className="icon-bubble tone-plum">
                      <Smartphone aria-hidden="true" />
                    </span>
                    <h3 className="h3">{m.title}</h3>
                  </div>
                  <p className="text-soft relative mt-8">{m.text}</p>
                  <p className="relative mt-2 font-display text-4xl font-extrabold tracking-tight text-plum-900 sm:text-5xl">
                    {toLocalDigits(m.number, lang)}
                  </p>
                  <div className="relative mt-5 flex flex-wrap items-center gap-2">
                    {m.providers.map((p) => (
                      <span key={p.name} className="provider-badge" style={{ "--brand": p.color } as React.CSSProperties}>
                        {p.name}
                      </span>
                    ))}
                  </div>
                  <div className="relative mt-8 flex flex-wrap items-center gap-4">
                    <CopyButton value={m.number} label={ui.copy} copiedLabel={ui.copied} />
                    <p className="text-soft text-sm">{m.note}</p>
                  </div>
                </article>
              </Tilt>
            </Reveal>

            {/* Bank — styled like a premium card */}
            <Reveal y={60} delay={0.12}>
              <Tilt className="group h-full rounded-[var(--radius-card)]" max={8}>
                <article id={b.id} className="bank-card relative h-full scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] p-8 text-cream sm:p-10">
                  <GradientMesh />
                  <Rings className="pointer-events-none absolute -bottom-28 -right-28 w-96 text-white/10" />
                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="icon-bubble tone-lime">
                        <Landmark aria-hidden="true" />
                      </span>
                      <h3 className="h3">{b.title}</h3>
                    </div>
                    <span className="bank-chip" aria-hidden="true" />
                  </div>
                  <dl className="relative mt-8 space-y-4">
                    {b.rows.map((r) => (
                      <div key={r.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/10 pb-3">
                        <dt className="text-sm font-semibold text-cream/70">{r.label}</dt>
                        <dd className="flex flex-wrap items-center gap-3 font-bold">
                          <span className={r.label === b.rows[2]?.label ? "whitespace-nowrap font-mono tracking-wide sm:tracking-wider" : ""}>{r.value}</span>
                          {r.copy && <CopyButton value={r.value} label={ui.copy} copiedLabel={ui.copied} className="copy-btn-dark" />}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Tilt>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Where it goes ---------- */}
      <section className="section theme-forest grain" aria-labelledby="impact">
        <GradientMesh variant="forest" />
        <div className="container-x relative">
          <SectionHeading id="impact" eyebrow={d.impact.eyebrow} title={d.impact.title} align="center" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {w.areas.filter((a) => a.featured && a.image.src).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.12} y={60}>
                <Link href={`/our-work#${a.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[var(--radius-card)]">
                  <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="img-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <span className={`icon-bubble tone-${a.accent} mb-5 transition-transform duration-500 group-hover:-rotate-12`}>
                      <Icon name={a.icon} />
                    </span>
                    <h3 className="h3 text-cream">{a.title}</h3>
                    <p className="mt-2 text-cream/85">{a.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Steps ---------- */}
      <section className="section theme-cream" aria-labelledby="steps">
        <div className="container-x">
          <SectionHeading id="steps" eyebrow={d.steps.eyebrow} title={d.steps.title} align="center" />
          <ol className="relative grid gap-6 md:grid-cols-3">
            <span className="approach-line approach-line-light hidden md:block" aria-hidden="true" />
            {d.steps.items.map((st, i) => (
              <Reveal as="li" key={i} delay={i * 0.15} y={50} className="relative text-center">
                <span className="step-orb mx-auto">
                  <Icon name={st.icon} size={28} />
                  <span className="step-num">{toLocalDigits(i + 1, lang)}</span>
                </span>
                <h3 className="h3 mt-6">{st.title}</h3>
                <p className="text-soft mx-auto mt-2 max-w-xs">{st.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Confirm form ---------- */}
      <section id={d.confirm.id} className="section theme-plum grain scroll-mt-16" aria-labelledby="confirm-title">
        <GradientMesh />
        <Rings className="pointer-events-none absolute -right-40 top-10 w-[40rem] text-plum-300/20" strokeWidth={2} />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Reveal y={12}>
              <p className="eyebrow mb-4">{d.confirm.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="confirm-title" className="h2">
                {d.confirm.title}
              </h2>
              <p className="lead text-soft mt-5">{d.confirm.text}</p>
            </Reveal>
            <ul className="mt-8 space-y-3">
              {d.confirm.trust.map((t, i) => (
                <Reveal as="li" key={i} delay={0.1 + i * 0.08} x={-20} y={0} className="flex items-center gap-3 text-lg font-semibold">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-plum-950">
                    {i === 0 ? <ShieldCheck size={15} aria-hidden="true" /> : <Check size={15} strokeWidth={3} aria-hidden="true" />}
                  </span>
                  {t}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.3} className="mt-6">
              <p className="text-soft text-sm">
                {s.registration.authority} · {s.registration.number}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="card p-6 sm:p-10" y={50}>
            <DynamicForm config={d.confirm.form as FormConfig} />
          </Reveal>
        </div>
      </section>

      {/* ---------- Other ways ---------- */}
      <section className="theme-lime py-14" aria-label={d.otherWays.title}>
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="h3">{d.otherWays.title}</h2>
            <p className="mt-1 font-medium opacity-80">{d.otherWays.text}</p>
          </div>
          <Magnetic>
            <Link href={d.otherWays.href} className="btn btn-plum btn-shine">
              {d.otherWays.button}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Magnetic>
        </div>
      </section>
    </>
  );
}
