import { pageMetadata, work } from "@/lib/content";
import { WorkView } from "@/views/WorkView";

export const metadata = pageMetadata(work.seo, "/our-work");

export default function OurWorkPage() {
  return <WorkView />;
}
