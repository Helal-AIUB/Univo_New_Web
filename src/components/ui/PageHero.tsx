"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { ImageData } from "@/lib/content";
import { GradientMesh, Leaves, Rings } from "./Decor";
import { Reveal, WordsReveal } from "./Reveal";
import { Tilt } from "@/components/motion/Effects";

/** Dark hero banner at the top of every inner page, with drifting light and parallax. */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image?: ImageData;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90]);
  const rot = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, reduce ? 1 : 0.3]);

  return (
    <section
      ref={ref}
      className="theme-plum grain relative overflow-hidden pt-[calc(var(--nav-h)+4rem)] pb-20 sm:pb-28 lg:pt-[calc(var(--nav-h)+6rem)]"
    >
      <GradientMesh />
      <motion.div style={{ rotate: rot }} className="pointer-events-none absolute -right-32 top-1/2 w-[34rem] -translate-y-1/2 sm:w-[44rem]">
        <Rings className="w-full text-plum-300/30" strokeWidth={2.5} />
      </motion.div>
      <Leaves count={5} />
      <motion.div style={{ y, opacity: fade }} className="container-x relative grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal y={12}>
            <p className="eyebrow mb-6">{eyebrow}</p>
          </Reveal>
          <WordsReveal key={title} as="h1" text={title} className="h1 max-w-4xl" />
          {text && (
            <Reveal delay={0.25} y={16}>
              <p className="lead text-soft mt-6">{text}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.35} y={16}>
              <div className="mt-8">{children}</div>
            </Reveal>
          )}
        </div>
        {image && (
          <Reveal delay={0.2} scale={0.85} y={0} className="relative mx-auto hidden w-full max-w-sm lg:block">
            <div className="hero-halo" aria-hidden="true" />
            <Tilt className="group rounded-full" max={10}>
              <div className="float-slow relative aspect-square overflow-hidden shape-blob shadow-2xl ring-4 ring-lime/80">
                <Image src={image.src} alt={image.alt} fill sizes="400px" className="img-cover" priority />
              </div>
            </Tilt>
          </Reveal>
        )}
      </motion.div>
    </section>
  );
}
