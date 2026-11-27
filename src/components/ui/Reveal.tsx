"use client";

import { createElement, Fragment, useEffect, useRef, type CSSProperties, type HTMLAttributes } from "react";

/**
 * Scroll reveals, driven by CSS (see "REVEAL SYSTEM" in globals.css).
 *
 * Content is visible by default. A tiny inline script in layout.tsx switches
 * the hidden-until-seen state on and reveals elements as they scroll into
 * view — so nothing can stay blank if the main JavaScript is slow or blocked
 * (the old Framer Motion version rendered `opacity: 0` and waited for React).
 */
declare global {
  interface Window {
    __reveal?: (el: Element) => void;
  }
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.__reveal) window.__reveal(el);
    else el.setAttribute("data-in", "");
  }, []);
  return ref;
}

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children?: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  /** Render as a different element, e.g. "li" inside lists. */
  as?: "div" | "li" | "article" | "section";
};

/** Fades + slides children in when they scroll into view. Respects reduced motion. */
export function Reveal({ children, delay = 0, y = 32, x = 0, scale = 1, as = "div", style, ...rest }: Props) {
  const ref = useReveal<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      suppressHydrationWarning: true,
      "data-reveal": "up",
      style: { "--rd": `${delay}s`, "--rx": `${x}px`, "--ry": `${y}px`, "--rs": scale, ...style } as CSSProperties,
      ...rest,
    },
    children,
  );
}

/**
 * Same word-by-word rise for the headline at the top of a page, in pure CSS:
 * it starts on first paint instead of waiting to be scrolled into view.
 */
export function WordsEnter({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <h1 className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word-mask inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
            <span className="enter-line inline-block" style={{ "--d": `${i * 0.045}s` } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h1>
  );
}

/** Splits a headline into words that rise in one after another. */
export function WordsReveal({
  text,
  className,
  delay = 0,
  as = "span",
  id,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2";
  id?: string;
}) {
  const ref = useReveal<HTMLElement>();
  const words = text.split(" ");
  return createElement(
    as,
    { ref, id, className, suppressHydrationWarning: true, "data-reveal": "words", "aria-label": text, style: { "--rd": `${delay}s` } as CSSProperties },
    words.map((w, i) => (
      <Fragment key={i}>
        <span className="word-mask inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <span className="reveal-word" style={{ "--i": i } as CSSProperties}>
            {w}
          </span>
        </span>
        {/* The space sits between the masks, where the browser can never collapse it. */}
        {i < words.length - 1 ? " " : null}
      </Fragment>
    )),
  );
}
