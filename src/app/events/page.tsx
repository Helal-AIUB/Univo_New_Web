import { events, pageMetadata } from "@/lib/content";
import { EventsView } from "@/views/EventsView";

export const metadata = pageMetadata(events.seo, "/events");

export default function EventsPage() {
  return <EventsView />;
}
