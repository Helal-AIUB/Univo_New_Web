"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatNumber } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Counts up from 0 to `value` once in view. Shows Bangla digits in Bangla mode.
 * The real number is rendered first, so it is correct even without JavaScript.
 */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  const reduce = useReducedMotion();
  const { lang } = useLanguage();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  const label = `${formatNumber(value, lang)}${suffix}`;

  return (
    <span ref={ref} aria-label={label}>
      <span aria-hidden="true">
        {formatNumber(reduce ? value : display, lang)}
        {suffix}
      </span>
    </span>
  );
}
