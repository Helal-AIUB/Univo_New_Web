"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * Decorative graphics inspired by the Univo logo: organic tree-rings
 * (growth, ripples, roots), falling leaves and soft gradient light.
 */

export const RING_PATHS = [
  "M100 18c26 0 52 9 66 31 13 21 18 46 9 70-9 25-29 46-55 53-27 8-58 3-78-17C22 136 12 108 17 81 22 52 41 27 68 21c11-2 21-3 32-3z",
  "M100 34c20 0 41 7 52 24 11 17 14 37 6 56-7 19-23 35-44 40-21 6-45 2-60-14-15-15-22-36-18-57 4-22 19-40 40-45 8-3 16-4 24-4z",
  "M101 50c15 0 30 6 38 18 8 13 10 28 4 42-6 14-18 25-33 29-15 4-32 1-43-11-11-11-15-26-12-41 3-16 14-29 29-34 6-2 11-3 17-3z",
  "M101 66c10 0 20 4 25 12 6 9 7 19 3 28-4 10-12 17-22 19-10 3-21 1-28-7-7-7-10-17-8-27 2-11 9-19 19-23 4-1 7-2 11-2z",
  "M101 82c5 0 10 2 13 6 3 4 3 10 1 14-2 5-6 8-11 9-5 1-10 0-13-4-4-3-5-8-4-13 1-5 4-9 9-11 2-1 3-1 5-1z",
];

export function Rings({
  className = "",
  stroke = "currentColor",
  strokeWidth = 3,
  spin = true,
}: {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  spin?: boolean;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <g className={spin ? "rings-spin" : undefined} style={{ transformBox: "fill-box" }}>
        {RING_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="rings-breathe"
            style={{ animationDelay: `${i * -1.4}s`, transformBox: "fill-box" }}
          />
        ))}
      </g>
    </svg>
  );
}

/** Rings that draw themselves as the section scrolls through the viewport. */
export function DrawRings({ className = "", strokeWidth = 2.5 }: { className?: string; strokeWidth?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.4"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const lengths = [
    useTransform(p, [0, 0.6], [0, 1]),
    useTransform(p, [0.1, 0.7], [0, 1]),
    useTransform(p, [0.2, 0.8], [0, 1]),
    useTransform(p, [0.3, 0.9], [0, 1]),
    useTransform(p, [0.4, 1], [0, 1]),
  ];
  const rotate = useTransform(p, [0, 1], [-40, 0]);
  return (
    <div ref={ref} className={className}>
    <motion.svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true" style={{ rotate: reduce ? 0 : rotate }}>
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-plum-500)" />
          <stop offset="55%" stopColor="var(--color-forest-500)" />
          <stop offset="100%" stopColor="var(--color-lime)" />
        </linearGradient>
      </defs>
      {RING_PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ pathLength: reduce ? 1 : lengths[i] }}
        />
      ))}
    </motion.svg>
    </div>
  );
}

/* Deterministic leaf positions (no Math.random → no hydration mismatch). */
const LEAVES = [
  { left: "6%", size: 18, duration: 19, delay: -2, hue: "var(--color-lime)" },
  { left: "18%", size: 12, duration: 24, delay: -11, hue: "var(--color-sky)" },
  { left: "31%", size: 22, duration: 21, delay: -6, hue: "var(--color-lime)" },
  { left: "47%", size: 14, duration: 27, delay: -16, hue: "var(--color-plum-300)" },
  { left: "59%", size: 20, duration: 18, delay: -9, hue: "var(--color-lime)" },
  { left: "72%", size: 11, duration: 25, delay: -3, hue: "var(--color-sky)" },
  { left: "84%", size: 17, duration: 22, delay: -13, hue: "var(--color-lime)" },
  { left: "93%", size: 13, duration: 29, delay: -20, hue: "var(--color-plum-300)" },
];

export function Leaves({ count = 8 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {LEAVES.slice(0, count).map((l, i) => (
        <svg
          key={i}
          className="leaf"
          viewBox="0 0 24 24"
          width={l.size}
          height={l.size}
          style={{ left: l.left, animationDuration: `${l.duration}s`, animationDelay: `${l.delay}s`, color: l.hue }}
        >
          <path
            fill="currentColor"
            opacity="0.75"
            d="M20.5 3.5C12 3.2 5 7.4 4 15.2c-.1 1 .2 2 .8 2.8L3 20l1.4 1 1.8-1.9c.9.5 1.9.7 2.9.5 7.6-1.4 11.2-8.3 11.4-16.1zM8.3 17.4c1.9-3.9 4.6-6.9 8.3-9.2-3.1 2.8-5.6 5.8-7.4 9.6l-.9-.4z"
          />
        </svg>
      ))}
    </div>
  );
}

/** Slowly drifting coloured light — gives dark sections a living, premium glow. */
export function GradientMesh({ variant = "plum" }: { variant?: "plum" | "forest" | "light" }) {
  return (
    <div className={`mesh mesh-${variant}`} aria-hidden="true">
      <span className="mesh-blob mesh-a" />
      <span className="mesh-blob mesh-b" />
      <span className="mesh-blob mesh-c" />
    </div>
  );
}

/** Soft organic blob used as a coloured backdrop behind images. */
export function Blob({ className = "", color = "var(--color-lime)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path
        fill={color}
        d="M43.6-58.9C56.3-50.7 66-37.1 70.5-21.9 75-6.7 74.2 10.1 67.7 24.2 61.2 38.3 49 49.7 34.7 57.9 20.4 66.1 4 71.1-13.4 70.4-30.8 69.7-49.2 63.3-60.3 50.4-71.4 37.5-75.2 18.2-73.6 0.1-72 -18-65 -34.9-53.4-43.3-41.8-51.7-25.6-51.6-10.5-55.6 4.6-59.6 30.9-67.1 43.6-58.9z"
        transform="translate(100 100)"
      />
    </svg>
  );
}
