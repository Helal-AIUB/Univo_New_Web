"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { team, type MemberL } from "@/lib/content";
import { useContent, useUI } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { Tilt } from "@/components/motion/Effects";

const tones = ["from-lime to-forest-500", "from-sky to-plum-300", "from-plum-300 to-plum-500", "from-sand-200 to-lime", "from-sky to-lime"];

function MemberCard({ m, i, featured = false }: { m: MemberL; i: number; featured?: boolean }) {
  const ui = useUI();
  const links = Object.entries(m.socials).filter(([, url]) => url);
  return (
    <Tilt className="group h-full rounded-[var(--radius-card)]" max={featured ? 5 : 9}>
      <article className={`card card-hover h-full ${featured ? "md:grid md:grid-cols-[1fr_1.1fr]" : ""}`}>
        <div className={`card-media relative bg-gradient-to-br ${tones[i % tones.length]} ${featured ? "aspect-[4/5] md:aspect-auto md:min-h-[28rem]" : "aspect-[4/5]"}`}>
          <Image
            src={m.image.src}
            alt={`${ui.portraitOf} ${m.name}`}
            fill
            sizes={featured ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"}
            className="img-cover"
            style={{ objectPosition: m.image.focus ?? "center" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {links.length > 0 && (
            <div className="absolute inset-x-0 bottom-0 flex translate-y-4 justify-center gap-2 p-5 opacity-0 transition-all duration-500 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
              {links.map(([platform, url]) => (
                <a
                  key={platform}
                  href={platform === "email" ? `mailto:${url}` : url}
                  target={platform === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={`${m.name} — ${platform}`}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white text-plum-900 transition hover:bg-lime"
                >
                  <SocialIcon platform={platform} className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className={`relative p-6 ${featured ? "flex flex-col justify-end overflow-hidden md:p-12" : ""}`}>
          {featured && <Rings className="pointer-events-none absolute -right-20 -top-20 w-72 text-plum-100" />}
          <p className="role-pill relative w-fit">{m.role}</p>
          <h2 className={`relative mt-3 ${featured ? "h1" : "h3"}`}>{m.name}</h2>
          {m.bio && <p className="text-soft relative mt-3 text-sm">{m.bio}</p>}
        </div>
      </article>
    </Tilt>
  );
}

export function TeamView() {
  const t = useContent(team);
  const [lead, ...rest] = t.members;

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} text={t.hero.text} />

      <section className="section theme-sand" aria-label={t.hero.title}>
        <div className="container-x space-y-6">
          {lead && (
            <Reveal y={60}>
              <MemberCard m={lead} i={0} featured />
            </Reveal>
          )}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rest.map((m, i) => (
              <Reveal as="li" key={m.image.src} delay={(i % 4) * 0.1} y={60}>
                <MemberCard m={m} i={i + 1} />
              </Reveal>
            ))}
          </ul>

          <Reveal y={40}>
            <Link
              href={t.joinCard.href}
              className="group theme-plum relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[var(--radius-card)] p-8 sm:flex-row sm:items-center sm:p-10"
            >
              <GradientMesh />
              <div className="relative flex items-center gap-5">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-dashed border-lime text-lime transition-transform duration-700 group-hover:rotate-180">
                  <Plus size={28} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="h3 text-cream">{t.joinCard.title}</h2>
                  <p className="text-soft mt-1">{t.joinCard.text}</p>
                </div>
              </div>
              <span className="btn btn-lime btn-shine relative">
                {t.joinCard.button}
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
