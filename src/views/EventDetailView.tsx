"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CalendarPlus,
  Check,
  Clock,
  ExternalLink,
  Hourglass,
  MapPin,
  Navigation,
  Phone,
  Share2,
  Ticket,
  Users,
  Wallet,
} from "lucide-react";
import { embeddableFormUrl, events, hasKnownDate, registrationState, site, socialUrl, type EventL } from "@/lib/content";
import { formatDateRange, toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage, useUI } from "@/components/providers/LanguageProvider";
import { Reveal, WordsEnter, WordsReveal } from "@/components/ui/Reveal";
import { GradientMesh, Leaves, Rings } from "@/components/ui/Decor";
import { Gallery } from "@/components/gallery/Gallery";
import { EventCard, RegistrationTag } from "@/components/cards/EventCard";
import { Countdown } from "@/components/events/Countdown";
import { Magnetic, Tilt } from "@/components/motion/Effects";
import { SocialIcon } from "@/components/ui/SocialIcon";

const enc = encodeURIComponent;
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "Add to Google Calendar" link for an all-day event (end date is exclusive). */
function calendarUrl(e: EventL) {
  const a = ISO.exec(e.date);
  if (!a) return "";
  const b = ISO.exec(e.endDate) ?? a;
  const compact = (ms: number) => new Date(ms).toISOString().slice(0, 10).replace(/-/g, "");
  const start = Date.UTC(+a[1], +a[2] - 1, +a[3]);
  const end = Date.UTC(+b[1], +b[2] - 1, +b[3]) + 86_400_000;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(e.title)}&dates=${compact(start)}/${compact(end)}&location=${enc(e.location)}&details=${enc(e.summary)}`;
}

function ShareButton({ title, className }: { title: string; className: string }) {
  const ui = useUI();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* cancelled or blocked */
    }
  };
  return (
    <button type="button" onClick={share} className={className} aria-live="polite">
      {copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />}
      {copied ? ui.linkCopied : ui.share}
    </button>
  );
}

export function EventDetailView({ slug }: { slug: string }) {
  const all = useContent(events);
  const s = useContent(site);
  const { lang } = useLanguage();
  const e = all.items.find((x) => x.slug === slug)!;
  const L = all.labels;
  const upcoming = e.status === "upcoming";
  const reg = registrationState(e);
  const formUrl = e.registration.formUrl;
  const embedUrl = e.registration.embed ? embeddableFormUrl(formUrl) : "";
  const calendar = upcoming ? calendarUrl(e) : "";
  const mapUrl = e.mapQuery || e.location ? `https://www.google.com/maps/search/?api=1&query=${enc(e.mapQuery || e.location)}` : "";
  const facebook = socialUrl("facebook");
  const others = all.items.filter((o) => o.slug !== slug).slice(0, 3);
  const dateText = hasKnownDate(e) ? formatDateRange(e.date, e.endDate, lang) : "";

  const facts = [
    { Icon: CalendarDays, label: L.when, value: dateText },
    { Icon: Clock, label: L.time, value: e.time },
    { Icon: MapPin, label: L.where, value: e.location },
    { Icon: Wallet, label: L.fee, value: upcoming ? e.registration.fee : "" },
    { Icon: Users, label: L.seats, value: upcoming ? e.registration.seats : "" },
    { Icon: Hourglass, label: L.deadline, value: upcoming && e.registration.deadline ? formatDateRange(e.registration.deadline, "", lang) : "" },
  ].filter((f) => f.value);

  const body = e.details.length > 0 ? e.details : e.summary ? [e.summary] : [];

  return (
    <article>
      {/* ---------- Header ---------- */}
      <header className="theme-plum grain relative overflow-hidden pt-[calc(var(--nav-h)+2.5rem)] pb-16 lg:pt-[calc(var(--nav-h)+4.5rem)] lg:pb-24">
        <GradientMesh />
        <Rings className="pointer-events-none absolute -left-40 top-0 w-[36rem] text-plum-300/25" strokeWidth={2} />
        <Leaves count={4} />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <Link href="/events" className="link-arrow enter-up mb-7 text-sm text-lime">
              <ArrowLeft size={16} aria-hidden="true" />
              {L.back}
            </Link>
            <div className="enter-up mb-5 flex flex-wrap items-center gap-2" style={{ "--d": "0.05s" } as React.CSSProperties}>
              {e.category && <span className="eyebrow">{e.category}</span>}
              {upcoming ? <RegistrationTag event={e} /> : <span className="tag tag-dark">{L.completed}</span>}
            </div>
            <WordsEnter key={e.title} text={e.title} className="h1" />
            {e.summary && (
              <p className="lead text-soft enter-slide mt-6" style={{ "--d": "0.1s" } as React.CSSProperties}>
                {e.summary}
              </p>
            )}

            <ul className="enter-up mt-7 flex flex-col gap-2.5 font-semibold sm:flex-row sm:flex-wrap sm:gap-x-7" style={{ "--d": "0.32s" } as React.CSSProperties}>
              {dateText && (
                <li className="flex items-center gap-2.5">
                  <CalendarDays size={18} className="shrink-0 text-lime" aria-hidden="true" />
                  {dateText}
                </li>
              )}
              {e.time && (
                <li className="flex items-center gap-2.5">
                  <Clock size={18} className="shrink-0 text-lime" aria-hidden="true" />
                  {e.time}
                </li>
              )}
              {e.location && (
                <li className="flex items-center gap-2.5">
                  <MapPin size={18} className="shrink-0 text-lime" aria-hidden="true" />
                  {e.location}
                </li>
              )}
            </ul>

            {upcoming && <Countdown date={e.date} className="enter-up mt-8" />}

            <div className="enter-up mt-8 flex flex-wrap gap-3" style={{ "--d": "0.4s" } as React.CSSProperties}>
              {reg === "open" && (
                <Magnetic>
                  <a href="#register" className="btn btn-lime btn-shine">
                    <Ticket size={18} aria-hidden="true" />
                    {L.register}
                  </a>
                </Magnetic>
              )}
              {calendar && (
                <a href={calendar} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <CalendarPlus size={17} aria-hidden="true" />
                  {L.addToCalendar}
                </a>
              )}
              <ShareButton title={e.title} className="btn btn-ghost" />
            </div>
          </div>

          <div className="enter-pop relative mx-auto w-full max-w-sm lg:max-w-md">
            <div className="hero-halo" aria-hidden="true" />
            <Tilt className="group rounded-[2rem]" max={7}>
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-lime/70">
                <Image
                  src={e.image.src}
                  alt={e.image.alt}
                  width={e.image.width}
                  height={e.image.height}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="h-auto max-h-[34rem] w-full object-cover"
                  style={{ objectPosition: e.image.focus }}
                />
              </div>
            </Tilt>
          </div>
        </div>
      </header>

      {/* ---------- About + at-a-glance ---------- */}
      <section className="section theme-sand">
        <div className="container-x grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <div className="space-y-12">
            {body.length > 0 && (
              <div>
                <Reveal y={12}>
                  <h2 className="eyebrow mb-6">{L.about}</h2>
                </Reveal>
                <div className="space-y-5 text-lg leading-relaxed">
                  {body.map((p, i) => (
                    <Reveal key={i} delay={i * 0.08}>
                      <p className={i === 0 ? "font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl" : "text-soft"}>{p}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {e.highlights.length > 0 && (
              <div>
                <Reveal y={12}>
                  <h2 className="h3 mb-5">{L.highlights}</h2>
                </Reveal>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {e.highlights.map((h, i) => (
                    <Reveal as="li" key={i} delay={i * 0.06} y={18} className="card flex items-center gap-3 p-4 font-semibold shadow-none ring-1 ring-plum-900/8">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-plum-950">
                        <Check size={15} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {h}
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}

            {e.schedule.length > 0 && (
              <div>
                <Reveal y={12}>
                  <h2 className="h3 mb-5">{L.schedule}</h2>
                </Reveal>
                <ol className="schedule">
                  {e.schedule.map((row, i) => (
                    <Reveal as="li" key={i} delay={i * 0.06} y={18} className="schedule-item">
                      <span className="schedule-time">{row.time}</span>
                      <span className="font-semibold">{row.title}</span>
                    </Reveal>
                  ))}
                </ol>
              </div>
            )}

            {e.link && (
              <Reveal>
                <Link href={e.link} className="link-arrow text-lg text-plum-500">
                  {L.related}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal className="card p-6 sm:p-7" x={24} y={0}>
              <h2 className="h3 mb-2">{L.glance}</h2>
              <dl>
                {facts.map((f, i) => (
                  <div key={i} className="fact-row">
                    <span className="fact-ico">
                      <f.Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="fact-label">{f.label}</dt>
                      <dd className="font-bold">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-5 grid gap-2.5">
                {reg === "open" && (
                  <a href="#register" className="btn btn-plum btn-shine w-full">
                    <Ticket size={18} aria-hidden="true" />
                    {L.register}
                  </a>
                )}
                {reg === "soon" && <p className="form-status" data-tone="info">{L.registrationSoon}</p>}
                {mapUrl && (
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">
                    <Navigation size={17} aria-hidden="true" />
                    {L.directions}
                  </a>
                )}
                {s.contact.phone && (
                  <a href={`tel:${s.contact.phoneHref}`} className="text-soft mt-2 flex items-center justify-center gap-2 text-sm font-semibold transition hover:text-plum-500">
                    <Phone size={15} aria-hidden="true" />
                    {L.questions} · {toLocalDigits(s.contact.phone, lang)}
                  </a>
                )}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ---------- Registration (Google Form) ---------- */}
      {(reg === "open" || reg === "closed") && (
        <section id="register" className="section theme-forest grain scroll-mt-16" aria-labelledby="register-title">
          <GradientMesh variant="forest" />
          <div className="container-x relative">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <Reveal y={12}>
                  <p className="eyebrow mb-4 justify-center">{reg === "open" ? L.registrationOpen : L.registrationClosed}</p>
                </Reveal>
                <WordsReveal key={L.registerTitle} as="h2" id="register-title" text={L.registerTitle} className="h2" />
                <Reveal delay={0.1} y={14}>
                  <p className="text-soft mx-auto mt-4 max-w-xl text-lg">{reg === "open" ? L.registerText : L.closedText}</p>
                  {reg === "open" && e.registration.note && <p className="mt-2 font-semibold text-lime">{e.registration.note}</p>}
                </Reveal>
              </div>

              {reg === "open" ? (
                <Reveal y={30}>
                  {embedUrl && (
                    <div className="card p-2 sm:p-3" data-lenis-prevent>
                      <iframe src={embedUrl} title={`${L.register} — ${e.title}`} className="form-frame" loading="lazy" />
                    </div>
                  )}
                  <div className={`flex flex-col items-center gap-2 text-center ${embedUrl ? "mt-5" : ""}`}>
                    {embedUrl && <p className="text-soft text-sm">{L.formTrouble}</p>}
                    <a href={formUrl} target="_blank" rel="noopener noreferrer" className={embedUrl ? "btn btn-ghost btn-sm" : "btn btn-lime btn-shine"}>
                      <ExternalLink size={embedUrl ? 15 : 18} aria-hidden="true" />
                      {embedUrl ? L.openForm : L.register}
                    </a>
                  </div>
                </Reveal>
              ) : (
                facebook && (
                  <div className="flex justify-center">
                    <a href={facebook} target="_blank" rel="noopener noreferrer" className="btn btn-lime btn-shine">
                      <SocialIcon platform="facebook" className="h-4 w-4" />
                      {all.emptyUpcoming.button}
                    </a>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Photos ---------- */}
      {e.gallery.length > 0 && (
        <section className="section theme-cream" aria-labelledby="event-photos">
          <div className="container-x">
            <WordsReveal key={L.photos} as="h2" id="event-photos" text={L.photos} className="h2 mb-10" />
            <Gallery items={e.gallery.map((g) => ({ ...g, caption: e.title }))} />
          </div>
        </section>
      )}

      {/* ---------- More events ---------- */}
      {others.length > 0 && (
        <section className="section theme-sky" aria-labelledby="more-events">
          <div className="container-x">
            <WordsReveal key={L.more} as="h2" id="more-events" text={L.more} className="h2 mb-10" />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o, i) => (
                <Reveal as="li" key={o.slug} delay={i * 0.08}>
                  <EventCard event={o} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Sticky register bar (phones & tablets) ---------- */}
      {reg === "open" && (
        <div className="register-bar">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{e.title}</p>
            <p className="truncate text-xs text-cream/70">{dateText}</p>
          </div>
          <a href="#register" className="btn btn-lime btn-sm shrink-0">
            <Ticket size={16} aria-hidden="true" />
            {L.register}
          </a>
        </div>
      )}
    </article>
  );
}
