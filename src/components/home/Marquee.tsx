"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Rings } from "@/components/ui/Decor";

/** Two endless bands of words drifting in opposite directions, tilted, nudged by scroll. */
export function Marquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shiftA = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["4%", "-8%"]);
  const shiftB = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "4%"]);

  const row = (hidden: boolean, reverse = false) => (
    <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`} aria-hidden={hidden || undefined}>
      {items.map((w) => (
        <span key={w} className="flex items-center gap-10 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
          {w}
          <Rings className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" strokeWidth={8} spin={false} />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={ref} className="relative z-10 -my-6 overflow-hidden py-6" aria-label={items.join(" · ")}>
      <motion.div style={{ x: shiftA }} className="theme-lime -ml-[5%] w-[110%] -rotate-2 py-4 shadow-xl sm:py-5">
        <div className="marquee">
          {row(false)}
          {row(true)}
        </div>
      </motion.div>
      <motion.div style={{ x: shiftB }} className="theme-plum -mt-3 -ml-[5%] w-[110%] rotate-1 py-3 sm:py-4" aria-hidden="true">
        <div className="marquee opacity-90">
          {row(true, true)}
          {row(true, true)}
        </div>
      </motion.div>
    </div>
  );
}
