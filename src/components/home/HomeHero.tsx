"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useCalmMotion, useReducedMotion } from "@/components/motion/useReducedMotion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { home } from "@/lib/content";
import { GradientMesh, Leaves, Rings } from "@/components/ui/Decor";
import { CircularText, Magnetic } from "@/components/motion/Effects";
import { useContent, useLanguage, useUI } from "@/components/providers/LanguageProvider";

export function HomeHero() {
  const h = useContent(home.hero);
  const ui = useUI();
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const calm = useCalmMotion();

  // Scroll-linked parallax (larger screens only: on phones it pushes the copy into the photo)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImage = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, 140]);
  const yInset = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, -100]);
  const yText = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, 90]);
  const rotRings = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, 50]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, calm ? 1 : 0.15]);

  // Pointer-linked depth (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const imgX = useTransform(smx, (v) => v * -18);
  const imgY = useTransform(smy, (v) => v * -14);
  const insetX = useTransform(smx, (v) => v * 26);
  const insetY = useTransform(smy, (v) => v * 20);
  const ringX = useTransform(smx, (v) => v * 30);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="theme-plum grain relative flex min-h-[100svh] items-center overflow-hidden pt-[calc(var(--nav-h)+2.5rem)] pb-28"
    >
      <GradientMesh />
      <motion.div style={{ rotate: rotRings, x: ringX }} className="pointer-events-none absolute -left-40 top-1/2 w-[44rem] -translate-y-1/2 sm:w-[60rem]">
        <Rings className="w-full text-plum-300/25" strokeWidth={2} />
      </motion.div>
      <Leaves />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        {/* Copy */}
        <motion.div style={{ y: yText, opacity: fade }}>
          <p key={`e-${lang}`} className="eyebrow enter-up mb-7">
            {h.eyebrow}
          </p>

          <h1 key={`h-${lang}`} className="display-xl" aria-label={h.titleLines.join(" ")}>
            {h.titleLines.map((line, i) => (
              <span key={line} className="word-mask block overflow-hidden pb-[0.06em]" aria-hidden="true">
                <span className={`enter-line block ${i === h.highlightLine ? "highlight" : ""}`} style={{ "--d": `${0.1 + i * 0.1}s` } as React.CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p key={`t-${lang}`} className="lead text-soft enter-up mt-8" style={{ "--d": "0.45s" } as React.CSSProperties}>
            {h.text}
          </p>

          <div className="enter-up mt-10 flex flex-wrap gap-3" style={{ "--d": "0.55s" } as React.CSSProperties}>
            <Magnetic>
              <Link href={h.primaryCta.href} className="btn btn-lime btn-shine">
                {h.primaryCta.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href={h.secondaryCta.href} className="btn btn-ghost">
                {h.secondaryCta.label}
              </Link>
            </Magnetic>
          </div>
        </motion.div>

        {/* Visual stack */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-[min(100%,64svh)]">
          <div className="hero-halo" aria-hidden="true" />
          <motion.div style={{ y: yImage }} className="relative ml-auto w-[82%]">
            <motion.div
              style={{ x: imgX, y: imgY }}
              className="enter-pop relative aspect-[3/4] overflow-hidden shape-arch shadow-2xl"
            >
              <Image src={h.image.src} alt={h.image.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 34vw, 80vw" className="img-cover kenburns" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-950/50 via-transparent to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div style={{ y: yInset }} className="absolute -bottom-6 left-0 w-[46%]">
            <motion.div
              style={{ x: insetX, y: insetY }}
              className="enter-pop [--d:0.5s] relative aspect-square overflow-hidden rounded-full border-[6px] border-plum-900 shadow-2xl"
            >
              <Image src={h.insetImage.src} alt={h.insetImage.alt} fill sizes="240px" className="img-cover" />
            </motion.div>
          </motion.div>

          {/* Rotating circular text badge */}
          <div className="enter-pop [--d:0.8s] absolute -left-2 top-4 hidden h-28 w-28 sm:block lg:-left-10">
            <div className="relative grid h-full w-full place-items-center rounded-full bg-plum-950/70 backdrop-blur-md">
              <CircularText key={lang} text={h.circleText} className="absolute inset-0 h-full w-full text-lime" />
              <Rings className="h-10 w-10 text-lime" strokeWidth={10} spin={false} />
            </div>
          </div>

          <div className="enter-up [--d:0.7s] absolute right-0 top-8 sm:-right-4">
            <span className="float-slow inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-sm font-bold text-plum-950 shadow-xl shadow-lime/20">
              <BadgeCheck size={18} aria-hidden="true" />
              {h.badge}
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex" aria-hidden="true">
        <div className="scroll-cue" />
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-cream/50">{ui.scroll}</span>
      </div>
    </section>
  );
}
