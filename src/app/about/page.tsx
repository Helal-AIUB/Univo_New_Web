import { about, pageMetadata } from "@/lib/content";
import { AboutView } from "@/views/AboutView";

export const metadata = pageMetadata(about.seo, "/about", about.hero.image);

export default function AboutPage() {
  return <AboutView />;
}
