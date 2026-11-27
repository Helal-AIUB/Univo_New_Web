import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { campaigns, campaignSlugs, pageMetadata } from "@/lib/content";
import { CampaignDetailView } from "@/views/CampaignDetailView";

export function generateStaticParams() {
  return campaignSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/campaigns/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = campaigns.items.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.summary }, `/campaigns/${c.slug}`, c.cover);
}

async function CampaignContent({ params }: Pick<PageProps<"/campaigns/[slug]">, "params">) {
  const { slug } = await params;
  if (!campaignSlugs().includes(slug)) notFound();
  return <CampaignDetailView slug={slug} />;
}

// The slug is read inside <Suspense> so the shared page shell stays URL-independent (Next.js 16).
export default function CampaignPage({ params }: PageProps<"/campaigns/[slug]">) {
  return (
    <Suspense fallback={<div className="theme-plum min-h-svh" />}>
      <CampaignContent params={params} />
    </Suspense>
  );
}
