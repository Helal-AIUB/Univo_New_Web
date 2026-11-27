"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarHeart } from "lucide-react";
import { campaigns, events, home, socialUrl, work } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";
import { HomeHero } from "@/components/home/HomeHero";
import { Marquee } from "@/components/home/Marquee";
import { StackCards } from "@/components/home/StackCards";
import { FieldsGrid } from "@/components/home/FieldsGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icon";
import { Blob, DrawRings, GradientMesh, Rings } from "@/components/ui/Decor";
import { CampaignCard } from "@/components/cards/CampaignCard";
import { EventCard } from "@/components/cards/EventCard";
import { EventSpotlight } from "@/components/events/EventSpotlight";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Magnetic, ScrollFillText, Tilt } from "@/components/motion/Effects";

export function HomeView() {
  const h = useContent(home);
  const w = useContent(work);
  const c = useContent(campaigns);
  const ev = useContent(events);
  const facebook = socialUrl("facebook");

  const stats = h.stats.items.filter((s): s is typeof s & { value: number } => typeof s.value === "number");
  const featured = c.items.filter((x) => x.featured).slice(0, 2);
  const allUpcoming = ev.items.filter((e) => e.status === "upcoming");
  const spotlight = allUpcoming.find((e) => e.featured) ?? allUpcoming[0];
  const upcoming = allUpcoming.filter((e) => e !== spotlight).slice(0, 2);
  const recent = ev.items.filter((e) => e.status !== "upcoming").slice(0, spotlight ? 3 - upcoming.length : 2);
  const catLabel = (id: string) => w.areas.find((x) => x.id === id)?.title ?? id;
  const featuredAreas = w.areas.filter((a) => a.featured && a.image.src);

  return (
    <>
      <HomeHero />
      <Marquee items={h.marquee} />

      {/* ---------- Manifesto: words light up as you scroll ---------- */}
      <section className="section theme-sand" aria-label={h.manifesto.eyebrow}>
        <div className="container-x">
          <Reveal y={12}>
            <p className="eyebrow mb-8">{h.manifesto.eyebrow}</p>
          </Reveal>
          <ScrollFillText key={h.manifesto.text} text={h.manifesto.text} className="manifesto max-w-5xl" />
          <Reveal delay={0.1} className="mt-10">
            <Link href={h.manifesto.cta.href} className="link-arrow text-lg text-plum-500">
              {h.manifesto.cta.label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Impact counters + self-drawing rings ---------- */}
      {stats.length > 0 && (
        <section className="section theme-cream" aria-labelledby="stats-title">
          <div className="container-x grid items-center gap-8 sm:gap-14 lg:grid-cols-[1fr_1.3fr]">
            <div className="relative mx-auto aspect-square w-full max-w-[12rem] sm:max-w-sm">
              <DrawRings className="h-full w-full" strokeWidth={2.2} />
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="eyebrow justify-center">{h.stats.eyebrow}</p>
                </div>
              </div>
            </div>
            <div>
              <Reveal>
                <h2 id="stats-title" className="h2 max-w-lg">
                  {h.stats.title}
                </h2>
              </Reveal>
              <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-10 sm:mt-12 sm:gap-x-6">
                {stats.map((s, i) => (
                  <Reveal as="li" key={s.label} delay={i * 0.12} className="stat-item">
                    <p className="stat-number">
                      <Counter value={s.value} suffix={s.suffix} />
                    </p>
                    <p className="text-soft mt-2 text-sm font-semibold sm:text-base">{s.label}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Focus areas: pinned stacking cards ---------- */}
      <section className="theme-forest grain relative overflow-x-clip py-[var(--section-y)]" aria-labelledby="work-title">
        <GradientMesh variant="forest" />
        <div className="container-x relative">
          <SectionHeading id="work-title" eyebrow={h.work.eyebrow} title={h.work.title} cta={h.work.cta} />
          <StackCards areas={featuredAreas} />
          <div className="mt-16 sm:mt-24">
            <Reveal y={12}>
              <h3 className="h3 mb-8 text-cream">{h.work.fieldsTitle}</h3>
            </Reveal>
            <FieldsGrid fields={w.areas} dark more={{ ...w.fieldsSection.moreCard }} />
          </div>
        </div>
      </section>

      {/* ---------- Featured campaigns ---------- */}
      {featured.length > 0 && (
        <section className="section theme-sand" aria-labelledby="campaigns-title">
          <div className="container-x">
            <SectionHeading id="campaigns-title" eyebrow={h.campaigns.eyebrow} title={h.campaigns.title} cta={h.campaigns.cta} />
            <div className="grid gap-6 md:grid-cols-2">
              {featured.map((x, i) => (
                <Reveal key={x.slug} delay={i * 0.15} y={60}>
                  <CampaignCard campaign={x} categoryLabel={catLabel(x.category)} large />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Events ---------- */}
      <section className="section theme-sky" aria-labelledby="events-title">
        <div className="container-x">
          <SectionHeading id="events-title" eyebrow={h.events.eyebrow} title={h.events.title} cta={h.events.cta} />
          {spotlight && (
            <Reveal y={40} className="mb-6">
              <EventSpotlight event={spotlight} />
            </Reveal>
          )}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {!spotlight && (
              <Reveal>
                <Tilt className="group h-full rounded-[var(--radius-card)]" max={6}>
                  <div className="theme-plum relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-8 shadow-xl">
                    <GradientMesh />
                    <Rings className="pointer-events-none absolute -right-16 -top-16 w-64 text-plum-300/30" />
                    <span className="icon-bubble tone-lime relative float-slow">
                      <CalendarHeart aria-hidden="true" />
                    </span>
                    <div className="relative">
                      <p className="h3 text-cream">{ev.emptyUpcoming.title}</p>
                      <p className="text-soft mt-2">{ev.emptyUpcoming.text}</p>
                      {facebook && (
                        <a href={facebook} target="_blank" rel="noopener noreferrer" className="btn btn-lime btn-sm btn-shine mt-6">
                          <SocialIcon platform="facebook" className="h-4 w-4" />
                          {ev.emptyUpcoming.button}
                        </a>
                      )}
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            )}
            {[...upcoming, ...recent].map((e, i) => (
              <Reveal key={e.slug} delay={(i + 1) * 0.12} y={50}>
                <EventCard event={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Get involved ---------- */}
      <section className="section theme-plum grain" aria-labelledby="involve-title">
        <GradientMesh />
        <Rings className="pointer-events-none absolute left-1/2 top-1/2 w-[70rem] -translate-x-1/2 -translate-y-1/2 text-plum-300/15" strokeWidth={1.5} />
        <div className="container-x relative">
          <SectionHeading id="involve-title" eyebrow={h.involve.eyebrow} title={h.involve.title} align="center" />
          <div className="grid gap-5 md:grid-cols-3">
            {h.involve.cards.map((card, i) => (
              <Reveal key={card.href + i} delay={i * 0.12} y={60}>
                <Tilt className="group h-full rounded-[var(--radius-card)]" max={8}>
                  <Link
                    href={card.href}
                    className={`tone-${card.tone} relative flex h-full min-h-56 flex-col justify-between gap-6 overflow-hidden rounded-[var(--radius-card)] p-6 md:min-h-72 lg:p-8`}
                  >
                    <Blob className="pointer-events-none absolute -right-12 -top-12 w-48 opacity-40 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-150" color="#ffffff" />
                    <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-plum-950 text-lime transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                      <Icon name={card.icon} size={26} />
                    </span>
                    <div className="relative">
                      <h3 className="font-display text-3xl font-extrabold tracking-tight lg:text-4xl">{card.title}</h3>
                      <p className="mt-2 font-medium opacity-80">{card.text}</p>
                      <span className="mt-6 inline-flex items-center gap-2 font-bold">
                        {h.involve.cardCta}
                        <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Partners strip ---------- */}
      <section className="theme-sand py-16 sm:py-20" aria-labelledby="partners-title">
        <div className="container-x">
          <p id="partners-title" className="eyebrow mb-8 flex justify-center">
            {h.partners.eyebrow}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-16">
            {h.partners.items.map((p, i) => (
              <Reveal
                as="li"
                key={i}
                delay={i * 0.08}
                y={12}
                className="partner-name font-display text-xl font-bold tracking-tight sm:text-2xl"
              >
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={160} height={60} className="h-10 w-auto object-contain grayscale transition hover:grayscale-0" />
                ) : p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </Reveal>
            ))}
          </ul>
          <div className="mt-14 flex justify-center">
            <Magnetic>
              <Link href={h.hero.primaryCta.href} className="btn btn-plum btn-shine">
                {h.hero.primaryCta.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}
