"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { work } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Blob, GradientMesh } from "@/components/ui/Decor";
import { FieldsGrid } from "@/components/home/FieldsGrid";
import { ImageReveal, Magnetic, Parallax, Tilt } from "@/components/motion/Effects";

const blobColor: Record<string, string> = {
  lime: "var(--color-lime)",
  sky: "var(--color-sky)",
  sand: "var(--color-sand-200)",
  plum: "var(--color-plum-100)",
};

export function WorkView() {
  const w = useContent(work);
  const featured = w.areas.filter((a) => a.featured && a.image.src);

  return (
    <>
      <PageHero eyebrow={w.hero.eyebrow} title={w.hero.title} text={w.hero.text} />

      {/* All fields */}
      <section className="section theme-cream" aria-labelledby="fields">
        <div className="container-x">
          <SectionHeading id="fields" eyebrow={w.fieldsSection.eyebrow} title={w.fieldsSection.title} />
          <FieldsGrid fields={w.areas} anchors more={w.fieldsSection.moreCard} />
        </div>
      </section>

      {/* Featured deep-dives */}
      <section className="section theme-sand" aria-labelledby="focus">
        <div className="container-x">
          <SectionHeading id="focus" eyebrow={w.featuredSection.eyebrow} title={w.featuredSection.title} />
          <div className="space-y-20 md:space-y-32">
            {featured.map((a, i) => {
              const flip = i % 2 === 1;
              return (
                <article id={`focus-${a.id}`} key={a.id} className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-16">
                  <div className={`relative mx-auto w-full max-w-md md:max-w-none ${flip ? "md:order-2" : ""}`}>
                    <Parallax offset={40} className="absolute -left-6 -top-6 w-[80%] sm:-left-8 sm:-top-8">
                      <Blob className="w-full rings-spin opacity-90" color={blobColor[a.accent]} />
                    </Parallax>
                    <Tilt className="group shape-leaf" max={6}>
                      <ImageReveal className="relative aspect-[4/5] overflow-hidden shape-leaf shadow-2xl">
                        <Image
                          src={a.image.src}
                          alt={a.image.alt}
                          fill
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className="img-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                      </ImageReveal>
                    </Tilt>
                  </div>
                  <div>
                    <Reveal y={16}>
                      <span className={`icon-bubble tone-${a.accent}`}>
                        <Icon name={a.icon} size={26} />
                      </span>
                    </Reveal>
                    <Reveal delay={0.05}>
                      <h3 className="h2 mt-6">{a.title}</h3>
                      <p className="lead text-soft mt-4">{a.tagline}</p>
                    </Reveal>
                    <ul className="mt-8 space-y-3">
                      {a.points.map((p, j) => (
                        <Reveal as="li" key={j} delay={0.1 + j * 0.08} x={-20} y={0} className="flex items-center gap-3 text-base font-semibold sm:text-lg">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-plum-500 text-white">
                            <Check size={15} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {p}
                        </Reveal>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section theme-forest grain" aria-labelledby="approach">
        <GradientMesh variant="forest" />
        <div className="container-x relative">
          <SectionHeading id="approach" eyebrow={w.approach.eyebrow} title={w.approach.title} align="center" />
          <ol className="relative grid gap-5 md:grid-cols-3">
            <span className="approach-line hidden md:block" aria-hidden="true" />
            {w.approach.steps.map((s, i) => (
              <Reveal as="li" key={i} delay={i * 0.15} y={50}>
                <Tilt className="group h-full rounded-[var(--radius-card)]" max={8}>
                  <div className="card-glass relative h-full p-7 sm:p-8">
                    <span className="absolute right-6 top-4 font-display text-6xl font-extrabold text-white/10" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="icon-bubble tone-lime transition-transform duration-500 group-hover:scale-110">
                      <Icon name={s.icon} />
                    </span>
                    <h3 className="h3 mt-8 text-cream">{s.title}</h3>
                    <p className="text-soft mt-2">{s.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.3} className="mt-14 flex justify-center">
            <Magnetic>
              <Link href={w.approach.cta.href} className="btn btn-lime btn-shine">
                {w.approach.cta.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
