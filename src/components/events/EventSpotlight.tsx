"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock, MapPin, Ticket } from "lucide-react";
import { events, registrationState, type EventL } from "@/lib/content";
import { formatDateRange } from "@/lib/i18n";
import { useContent, useLanguage } from "@/components/providers/LanguageProvider";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { Magnetic } from "@/components/motion/Effects";
import { DateBadge, RegistrationTag } from "@/components/cards/EventCard";
import { Countdown } from "./Countdown";

/** Large feature card for the next upcoming event: poster, facts, live countdown and a Register button. */
export function EventSpotlight({ event }: { event: EventL }) {
  const { lang } = useLanguage();
  const L = useContent(events.labels);
  const canRegister = registrationState(event) === "open";
  const href = `/events/${event.slug}`;

  return (
    <article className="theme-plum relative grid overflow-hidden rounded-[var(--radius-card)] shadow-2xl lg:grid-cols-[1fr_1.15fr]">
      <GradientMesh />
      <Rings className="pointer-events-none absolute -right-24 -top-24 w-96 text-plum-300/25" />

      <Link href={href} className="group relative block min-h-64 overflow-hidden sm:min-h-80 lg:min-h-[30rem]" aria-label={event.title} tabIndex={-1}>
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="img-cover transition-transform duration-1000 group-hover:scale-105"
          style={{ objectPosition: event.image.focus }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-plum-950/40" />
        <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
          <DateBadge date={event.date} />
        </div>
      </Link>

      <div className="relative flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow">{L.nextEvent}</span>
          <RegistrationTag event={event} />
        </div>
        <div>
          {event.category && <p className="mb-2 text-sm font-bold text-lime/90">{event.category}</p>}
          <h3 className="h2 text-cream">
            <Link href={href} className="transition-colors hover:text-lime">
              {event.title}
            </Link>
          </h3>
          {event.summary && <p className="text-soft mt-3 max-w-lg text-lg">{event.summary}</p>}
        </div>

        <ul className="flex flex-col gap-2 text-sm font-semibold text-cream/90 sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li className="flex items-center gap-2">
            <CalendarDays size={16} className="shrink-0 text-lime" aria-hidden="true" />
            {formatDateRange(event.date, event.endDate, lang)}
          </li>
          {event.time && (
            <li className="flex items-center gap-2">
              <Clock size={16} className="shrink-0 text-lime" aria-hidden="true" />
              {event.time}
            </li>
          )}
          {event.location && (
            <li className="flex items-center gap-2">
              <MapPin size={16} className="shrink-0 text-lime" aria-hidden="true" />
              {event.location}
            </li>
          )}
        </ul>

        <Countdown date={event.date} />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {canRegister && (
            <Magnetic>
              <Link href={`${href}#register`} className="btn btn-lime btn-shine">
                <Ticket size={18} aria-hidden="true" />
                {L.register}
              </Link>
            </Magnetic>
          )}
          <Link href={href} className={canRegister ? "btn btn-ghost" : "btn btn-lime btn-shine"}>
            {L.details}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
