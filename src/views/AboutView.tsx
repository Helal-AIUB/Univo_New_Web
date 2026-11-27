"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { BadgeCheck, Compass, Eye } from "lucide-react";
import { about, site } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { ImageReveal, Tilt } from "@/components/motion/Effects";

export function AboutView() {
  const a = useContent(about);
  const s = useContent(site);
  const reg = s.registration;
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.7", "end 0.6"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} text={a.hero.text} image={a.hero.image} />

      {/* Mission & vision */}
      <section className="section theme-sand" aria-label={`${a.mission.eyebrow} · ${a.vision.eyebrow}`}>
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { ...a.mission, Icon: Compass, tone: "gradient-plum" },
            { ...a.vision, Icon: Eye, tone: "gradient-forest" },
          ].map((b, i) => (
            <Reveal key={i} delay={i * 0.15} y={60}>
              <Tilt className="group h-full rounded-[var(--radius-card)]" max={5}>
                <article className={`${b.tone} relative flex h-full min-h-[24rem] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-8 text-cream sm:p-12`}>
                  <Rings className="pointer-events-none absolute -bottom-24 -right-24 w-80 text-white/10" />
                  <span className="icon-bubble tone-lime relative transition-transform duration-500 group-hover:rotate-12">
                    <b.Icon aria-hidden="true" />
                  </span>
                  <div className="relative mt-10">
                    <p className="eyebrow mb-4 !text-lime">{b.eyebrow}</p>
                    <h2 className="h2">{b.title}</h2>
                    <p className="mt-5 max-w-md text-lg text-cream/85">{b.text}</p>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section theme-cream" aria-labelledby="values">
        <div className="container-x">
          <SectionHeading id="values" eyebrow={a.values.eyebrow} title={a.values.title} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => (
              <Reveal as="li" key={i} delay={i * 0.1} y={50}>
                <Tilt className="group h-full rounded-[var(--radius-card)]" max={8}>
                  <div className="card card-hover h-full p-7">
                    <span className={`icon-bubble ${["tone-lime", "tone-sky", "tone-plum", "tone-sand"][i % 4]} transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110`}>
                      <Icon name={v.icon} />
                    </span>
                    <h3 className="h3 mt-8">{v.title}</h3>
                    <p className="text-soft mt-2">{v.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Story timeline with a line that grows as you scroll */}
      <section className="section theme-plum grain" aria-labelledby="story">
        <GradientMesh />
        <div className="container-x relative">
          <SectionHeading id="story" eyebrow={a.timeline.eyebrow} title={a.timeline.title} align="center" />
          <ol ref={timelineRef} className="timeline relative mx-auto max-w-5xl space-y-14 md:space-y-20">
            <motion.span aria-hidden="true" className="timeline-progress" style={{ scaleY: lineScale }} />
            {a.timeline.items.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <li key={i} className="relative grid gap-6 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
                  <motion.span
                    className="timeline-dot"
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  />
                  <Reveal x={left ? -50 : 50} y={0} className={left ? "md:text-right" : "md:order-2"}>
                    {m.year && <p className="font-display text-lg font-bold text-lime">{m.year}</p>}
                    <h3 className={`h3 text-cream ${m.year ? "mt-2" : ""}`}>{m.title}</h3>
                    <p className={`text-soft mt-2 md:max-w-sm ${left ? "md:ml-auto" : ""}`}>{m.text}</p>
                  </Reveal>
                  <div className={left ? "" : "md:order-1"}>
                    {m.image ? (
                      <ImageReveal className={`relative aspect-[4/3] max-w-sm overflow-hidden rounded-3xl shadow-2xl ${left ? "" : "md:ml-auto"}`}>
                        <Image src={m.image} alt={m.imageAlt} fill sizes="(min-width: 768px) 24rem, 90vw" className="img-cover" />
                      </ImageReveal>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Registration */}
      <section className="section theme-sand" aria-labelledby="registered">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal y={12}>
              <p className="eyebrow mb-4">{a.registration.eyebrow}</p>
            </Reveal>
            <Reveal>
              <h2 id="registered" className="h2">
                {a.registration.title}
              </h2>
              <p className="lead text-soft mt-5">{a.registration.text}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="card p-5">
                  <dt className="text-soft text-sm font-semibold">{a.registration.authorityLabel}</dt>
                  <dd className="mt-1 font-bold">{reg.authority}</dd>
                </div>
                <div className="card p-5">
                  <dt className="text-soft text-sm font-semibold">{a.registration.numberLabel}</dt>
                  <dd className="mt-1 flex items-center gap-2 font-bangla font-bold">
                    <BadgeCheck size={18} className="text-forest-500" aria-hidden="true" />
                    {reg.number}
                  </dd>
                  <dd className="text-soft font-bangla text-sm">{s.legalName}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
          {reg.certificateImage && (
            <Reveal scale={0.9} y={0}>
              <Tilt className="group rounded-3xl" max={6}>
                <div className="relative -rotate-2 overflow-hidden rounded-3xl border-8 border-white shadow-2xl transition-transform duration-700 group-hover:rotate-0">
                  <Image
                    src={reg.certificateImage}
                    alt={reg.certificateAlt}
                    width={reg.certificateWidth}
                    height={reg.certificateHeight}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </Tilt>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
