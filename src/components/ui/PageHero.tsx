"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useCalmMotion } from "@/components/motion/useReducedMotion";
import type { ImageData } from "@/lib/content";
import { GradientMesh, Leaves, Rings } from "./Decor";
import { WordsEnter } from "./Reveal";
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
  const calm = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, 90]);
  const rot = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, calm ? 1 : 0.3]);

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
        {/* Above the fold: pure-CSS entrances, so the text paints without waiting for JavaScript. */}
        <div>
          <div className="enter-slide">
            <p className="eyebrow mb-6">{eyebrow}</p>
          </div>
          <WordsEnter key={title} text={title} className="h1 max-w-4xl" />
          {text && (
            <p className="lead text-soft enter-slide mt-6" style={{ "--d": "0.1s" } as React.CSSProperties}>
              {text}
            </p>
          )}
          {children && (
            <div className="enter-up mt-8" style={{ "--d": "0.2s" } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="enter-pop relative mx-auto hidden w-full max-w-sm lg:block">
            <div className="hero-halo" aria-hidden="true" />
            <Tilt className="group rounded-full" max={10}>
              <div className="float-slow relative aspect-square overflow-hidden shape-blob shadow-2xl ring-4 ring-lime/80">
                {/* Hidden below 1024px, so it stays lazy: phones never download it. */}
                <Image src={image.src} alt={image.alt} fill sizes="400px" className="img-cover" />
              </div>
            </Tilt>
          </div>
        )}
      </motion.div>
    </section>
  );
}
