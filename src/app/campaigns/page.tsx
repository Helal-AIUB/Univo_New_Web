import { campaigns, pageMetadata } from "@/lib/content";
import { CampaignsView } from "@/views/CampaignsView";

export const metadata = pageMetadata(campaigns.seo, "/campaigns");

export default function CampaignsPage() {
  return <CampaignsView />;
}
