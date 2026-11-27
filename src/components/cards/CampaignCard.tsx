"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { CampaignL } from "@/lib/content";
import { Tilt } from "@/components/motion/Effects";

export function CampaignCard({
  campaign,
  categoryLabel,
  large = false,
}: {
  campaign: CampaignL;
  categoryLabel: string;
  large?: boolean;
}) {
  return (
    <Tilt className="group h-full rounded-[var(--radius-card)]" max={5}>
      <Link
        href={`/campaigns/${campaign.slug}`}
        className="card card-hover flex h-full flex-col"
        aria-label={`${campaign.title} — ${campaign.summary}`}
      >
        <div className={`card-media ${large ? "aspect-[4/3]" : "aspect-[5/4]"}`}>
          <Image
            src={campaign.cover.src}
            alt={campaign.cover.alt}
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
            className="img-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-x-0 top-0 flex flex-wrap gap-2 p-4">
            <span className="tag tag-dark">{categoryLabel}</span>
          </div>
          <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-lime text-plum-950 shadow-lg transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight size={22} aria-hidden="true" />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-plum-500">{campaign.subtitle}</p>
          <h3 className="h3 transition-colors group-hover:text-plum-500">{campaign.title}</h3>
          <p className="text-soft">{campaign.summary}</p>
          <p className="text-soft mt-auto flex items-center gap-1.5 pt-2 text-sm font-medium">
            <MapPin size={15} aria-hidden="true" />
            {campaign.location}
          </p>
        </div>
      </Link>
    </Tilt>
  );
}
