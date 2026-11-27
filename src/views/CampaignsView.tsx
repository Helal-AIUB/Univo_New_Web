"use client";

import { campaigns, work } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { CampaignBrowser } from "@/components/campaigns/CampaignBrowser";

export function CampaignsView() {
  const c = useContent(campaigns);
  const w = useContent(work);
  const categories = w.areas.map((a) => ({ id: a.id, label: a.title }));
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} />
      <section className="section theme-sand" aria-label={c.hero.title}>
        <div className="container-x">
          <CampaignBrowser items={c.items} categories={categories} />
        </div>
      </section>
    </>
  );
}
