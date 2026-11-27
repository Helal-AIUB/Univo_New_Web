import { contact, pageMetadata } from "@/lib/content";
import { ContactView } from "@/views/ContactView";

export const metadata = pageMetadata(contact.seo, "/contact");

export default function ContactPage() {
  return <ContactView />;
}
