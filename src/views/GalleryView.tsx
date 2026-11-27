"use client";

import { gallery } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/gallery/Gallery";

export function GalleryView() {
  const g = useContent(gallery);
  return (
    <>
      <PageHero eyebrow={g.hero.eyebrow} title={g.hero.title} text={g.hero.text} />
      <section className="section theme-sand" aria-label={g.hero.title}>
        <div className="container-x">
          <Gallery items={g.items} filters={g.filters} />
        </div>
      </section>
    </>
  );
}
