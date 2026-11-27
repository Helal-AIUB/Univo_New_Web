import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { events, eventSlugs, pageMetadata, site } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { EventDetailView } from "@/views/EventDetailView";

/** One page per entry in data/events.json → items (created automatically from the slug). */
export function generateStaticParams() {
  return eventSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = events.items.find((x) => x.slug === slug);
  if (!e) return {};
  return pageMetadata({ title: e.title, description: e.summary.en ? e.summary : e.title }, `/events/${e.slug}`, e.image);
}

async function EventContent({ params }: Pick<PageProps<"/events/[slug]">, "params">) {
  const { slug } = await params;
  const raw = events.items.find((x) => x.slug === slug);
  if (!raw) notFound();
  const e = localize(raw, "en");
  const iso = /^\d{4}-\d{2}-\d{2}$/;

  // Structured data so search engines can show the event with its date and place.
  const jsonLd = iso.test(e.date)
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        name: e.title,
        description: e.summary || undefined,
        startDate: e.date,
        endDate: iso.test(e.endDate) ? e.endDate : e.date,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: e.location ? { "@type": "Place", name: e.location, address: e.location } : undefined,
        image: [`${site.url}${e.image.src}`],
        organizer: { "@type": "Organization", name: site.name, url: site.url },
        url: `${site.url}/events/${e.slug}`,
      }
    : null;

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <EventDetailView slug={slug} />
    </>
  );
}

export default function EventPage({ params }: PageProps<"/events/[slug]">) {
  return (
    <Suspense fallback={<div className="theme-plum min-h-svh" />}>
      <EventContent params={params} />
    </Suspense>
  );
}
