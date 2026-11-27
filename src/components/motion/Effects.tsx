"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue } from "framer-motion";
import { useCalmMotion, useFinePointer, useReducedMotion } from "@/components/motion/useReducedMotion";
import { useReveal } from "@/components/ui/Reveal";
import { useUI } from "@/components/providers/LanguageProvider";
import { scrollToTarget } from "@/components/motion/SmoothScroll";

/* ------------------------------------------------------------------ */
/* Scroll progress bar (gradient line at the very top)                 */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Back-to-top — floating button that appears after a long scroll.     */
/* It steps aside once the footer's own bottom bar is on screen.       */
/* ------------------------------------------------------------------ */
export function BackToTop() {
  const ui = useUI();
  const [show, setShow] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const end = document.querySelector("[data-footer-end]");
    if (!end) return;
    const io = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting));
    io.observe(end);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button type="button" className="to-top" data-show={show && !atEnd} tabIndex={show && !atEnd ? 0 : -1} aria-label={ui.backToTop} onClick={() => scrollToTarget(0)}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Cursor follower — soft ring that trails the pointer (desktop only)  */
/* ------------------------------------------------------------------ */
export function CursorFollower() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest("a, button, [role='button'], input, select, textarea, label, [data-cursor]"));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      className="cursor-ring"
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      animate={{ scale: down ? 0.7 : hovering ? 1.9 : 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      data-hover={hovering}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic — child drifts toward the pointer                          */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className={`inline-flex ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Tilt — 3D card tilt with a moving glare                             */
/* ------------------------------------------------------------------ */
export function Tilt({ children, className = "", max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Touch screens get a plain box: no 3D layers or glare to paint.
  const active = useFinePointer() && !reduce;
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18 });
  const glare = useTransform(
    [px, py] as MotionValue<number>[],
    ([gx, gy]: number[]) => `radial-gradient(circle at ${gx * 100}% ${gy * 100}%, rgb(255 255 255 / 0.28), transparent 55%)`,
  );

  const onMove = (e: React.PointerEvent) => {
    if (!active || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={`relative ${active ? "[transform-style:preserve-3d]" : ""} ${className}`}
      style={active ? { rotateX: rx, rotateY: ry, transformPerspective: 1000 } : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
      {active && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 [.group:hover_&]:opacity-100"
          style={{ background: glare }}
        />
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollFillText — words light up one by one as you scroll            */
/* ------------------------------------------------------------------ */
export function ScrollFillText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <FillWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </FillWord>
      ))}
    </p>
  );
}

function FillWord({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <span className="relative mr-[0.25em] inline-block" aria-hidden="true">
      <motion.span className="inline-block" style={{ opacity, y }}>
        {children}
      </motion.span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax — content drifts at a different speed than the page        */
/* ------------------------------------------------------------------ */
export function Parallax({ children, offset = 60, className = "" }: { children: React.ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [offset, -offset]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ImageReveal — image unveils with a curtain wipe when in view        */
/* ------------------------------------------------------------------ */
export function ImageReveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className} suppressHydrationWarning data-reveal="img" style={{ "--rd": `${delay}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CircularText — slowly rotating ring of words                        */
/* ------------------------------------------------------------------ */
export function CircularText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`circular-text ${className}`} aria-hidden="true">
      <defs>
        <path id="circlePath" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text>
        <textPath href="#circlePath" textLength="490">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CopyButton — copies a value with a friendly confirmation            */
/* ------------------------------------------------------------------ */
export function CopyButton({ value, label, copiedLabel, className = "" }: { value: string; label: string; copiedLabel: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <button type="button" onClick={copy} className={`copy-btn ${className}`} data-copied={copied} aria-live="polite">
      <span className="inline-flex items-center gap-1.5">
        {copied ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <rect x="9" y="9" width="12" height="12" rx="2" />
            <path d="M5 15V5a2 2 0 012-2h10" />
          </svg>
        )}
        {copied ? copiedLabel : label}
      </span>
    </button>
  );
}
