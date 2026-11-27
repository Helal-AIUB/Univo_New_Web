"use client";

import { CalendarCheck, CalendarClock, CalendarHeart } from "lucide-react";
import { events, socialUrl } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, WordsReveal } from "@/components/ui/Reveal";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { EventCard } from "@/components/cards/EventCard";
import { EventSpotlight } from "@/components/events/EventSpotlight";
import { Gallery } from "@/components/gallery/Gallery";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Magnetic } from "@/components/motion/Effects";

export function EventsView() {
  const e = useContent(events);
  const { lang } = useLanguage();
  const upcoming = e.items.filter((x) => x.status === "upcoming");
  const past = e.items.filter((x) => x.status !== "upcoming");
  const spotlight = upcoming.find((x) => x.featured) ?? upcoming[0];
  const moreUpcoming = upcoming.filter((x) => x !== spotlight);
  const facebook = socialUrl("facebook");

  return (
    <>
      <PageHero eyebrow={e.hero.eyebrow} title={e.hero.title} text={e.hero.text}>
        <ul className="flex flex-wrap gap-2.5 text-sm font-bold">
          {upcoming.length > 0 && (
            <li>
              <a href="#upcoming" className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-plum-950 transition hover:bg-lime-soft">
                <CalendarClock size={16} aria-hidden="true" />
                {toLocalDigits(upcoming.length, lang)} {e.upcomingTitle}
              </a>
            </li>
          )}
          {past.length > 0 && (
            <li>
              <a href="#past" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 transition hover:bg-white/20">
                <CalendarCheck size={16} aria-hidden="true" />
                {toLocalDigits(past.length, lang)} {e.pastTitle}
              </a>
            </li>
          )}
        </ul>
      </PageHero>

      <section className="section theme-sand" aria-labelledby="upcoming">
        <div className="container-x">
          <WordsReveal key={e.upcomingTitle} as="h2" id="upcoming" text={e.upcomingTitle} className="h2 mb-10 scroll-mt-28" />
          {spotlight ? (
            <div className="space-y-6">
              <Reveal y={40}>
                <EventSpotlight event={spotlight} />
              </Reveal>
              {moreUpcoming.length > 0 && (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {moreUpcoming.map((x, i) => (
                    <Reveal as="li" key={x.slug} delay={i * 0.08} y={40}>
                      <EventCard event={x} />
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <Reveal y={40}>
              <div className="theme-plum relative flex flex-col items-start gap-6 overflow-hidden rounded-[var(--radius-card)] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
                <GradientMesh />
                <Rings className="pointer-events-none absolute -right-20 -top-20 w-80 text-plum-300/30" />
                <div className="relative flex items-center gap-5">
                  <span className="icon-bubble tone-lime float-slow">
                    <CalendarHeart aria-hidden="true" />
                  </span>
                  <div>
                    <p className="h3 text-cream">{e.emptyUpcoming.title}</p>
                    <p className="text-soft mt-1">{e.emptyUpcoming.text}</p>
                  </div>
                </div>
                {facebook && (
                  <Magnetic className="relative">
                    <a href={facebook} target="_blank" rel="noopener noreferrer" className="btn btn-lime btn-shine">
                      <SocialIcon platform="facebook" className="h-4 w-4" />
                      {e.emptyUpcoming.button}
                    </a>
                  </Magnetic>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="section theme-cream" aria-labelledby="past">
          <div className="container-x">
            <WordsReveal key={e.pastTitle} as="h2" id="past" text={e.pastTitle} className="h2 mb-10 scroll-mt-28" />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((x, i) => (
                <Reveal as="li" key={x.slug} delay={i * 0.08} y={40}>
                  <EventCard event={x} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {e.gallery.length > 0 && (
        <section className="section theme-sky" aria-labelledby="moments">
          <div className="container-x">
            <WordsReveal key={e.galleryTitle} as="h2" id="moments" text={e.galleryTitle} className="h2 mb-10" />
            <Gallery items={e.gallery} />
          </div>
        </section>
      )}
    </>
  );
}
