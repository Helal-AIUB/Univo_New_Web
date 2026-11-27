import { home, pageMetadata } from "@/lib/content";
import { HomeView } from "@/views/HomeView";

export const metadata = pageMetadata(home.seo, "/");

export default function HomePage() {
  return <HomeView />;
}
