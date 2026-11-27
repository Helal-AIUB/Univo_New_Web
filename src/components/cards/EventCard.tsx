"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Ticket } from "lucide-react";
import { events, hasKnownDate, registrationState, type EventL } from "@/lib/content";
import { formatDateRange, parseDate, toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage, useUI } from "@/components/providers/LanguageProvider";
import { Tilt } from "@/components/motion/Effects";

export function DateBadge({ date }: { date: string }) {
  const { lang } = useLanguage();
  const d = parseDate(date, lang);
  return (
    <div className="date-badge" aria-hidden="true">
      {d ? (
        <>
          <span className="day">{d.day}</span>
          <span className="month">
            {d.month} {d.shortYear}
          </span>
        </>
      ) : (
        <span className="day text-lg">{date === "TBC" ? (lang === "bn" ? "শিগগিরই" : "TBC") : toLocalDigits(date, lang)}</span>
      )}
    </div>
  );
}

/** Small pill that tells visitors whether they can register right now. */
export function RegistrationTag({ event, className = "" }: { event: EventL; className?: string }) {
  const L = useContent(events.labels);
  const state = registrationState(event);
  if (state === "none") return null;
  if (state === "open")
    return (
      <span className={`tag tag-live ${className}`}>
        <span className="status-dot" aria-hidden="true" />
        {L.registrationOpen}
      </span>
    );
  return <span className={`tag tag-closed ${className}`}>{state === "soon" ? L.registrationSoon : L.registrationClosed}</span>;
}

/** Event card — the whole card opens the event's own page (/events/<slug>). */
export function EventCard({ event }: { event: EventL }) {
  const { lang } = useLanguage();
  const ui = useUI();
  const L = useContent(events.labels);
  const upcoming = event.status === "upcoming";
  const canRegister = registrationState(event) === "open";
  const dateText = hasKnownDate(event) ? formatDateRange(event.date, event.endDate, lang) : "";

  return (
    <Tilt className="group h-full rounded-[var(--radius-card)]" max={5}>
      <Link href={`/events/${event.slug}`} className="card card-hover flex h-full flex-col" aria-label={dateText ? `${event.title} — ${dateText}` : event.title}>
        <div className="card-media aspect-[4/3]">
          <Image
            src={event.image.src}
            alt={event.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="img-cover"
            style={{ objectPosition: event.image.focus }}
          />
          {dateText && (
            <div className="absolute left-4 top-4">
              <DateBadge date={event.date} />
            </div>
          )}
          <span className={`tag absolute right-4 top-4 ${upcoming ? "tag-live" : "tag-dark"}`}>
            {upcoming && <span className="status-dot" aria-hidden="true" />}
            {upcoming ? ui.upcoming : ui.past}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          {event.category && <p className="text-xs font-bold uppercase tracking-[0.14em] text-plum-500">{event.category}</p>}
          <h3 className="h3 transition-colors group-hover:text-plum-500">{event.title}</h3>
          {event.summary && <p className="text-soft">{event.summary}</p>}
          <ul className="text-soft mt-auto space-y-1.5 pt-2 text-sm font-medium">
            {dateText && (
              <li className="flex items-center gap-2">
                <CalendarDays size={15} className="shrink-0" aria-hidden="true" />
                <span>
                  {dateText}
                  {event.time ? ` · ${event.time}` : ""}
                </span>
              </li>
            )}
            {event.location && (
              <li className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0" aria-hidden="true" />
                {event.location}
              </li>
            )}
          </ul>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-plum-900/10 pt-4">
            {canRegister ? (
              <span className="btn btn-plum btn-sm">
                <Ticket size={16} aria-hidden="true" />
                {L.register}
              </span>
            ) : (
              <span className="link-arrow text-plum-500">
                {L.details} <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            )}
            {canRegister && (
              <span className="grid h-10 w-10 place-items-center rounded-full bg-plum-50 text-plum-500 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
      </Link>
    </Tilt>
  );
}
