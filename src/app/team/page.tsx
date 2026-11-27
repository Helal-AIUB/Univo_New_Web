import { pageMetadata, team } from "@/lib/content";
import { TeamView } from "@/views/TeamView";

export const metadata = pageMetadata(team.seo, "/team");

export default function TeamPage() {
  return <TeamView />;
}
