import { donate, pageMetadata } from "@/lib/content";
import { DonateView } from "@/views/DonateView";

export const metadata = pageMetadata(donate.seo, "/donate", donate.hero.image);

export default function DonatePage() {
  return <DonateView />;
}
