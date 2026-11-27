"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Hydration-safe media query. The server (and the first client render) always
 * answer `false`; the real value applies right after, with no mismatch.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", callback);
      return () => mq.removeEventListener("change", callback);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Visitor asked their device to reduce motion. */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/**
 * "Keep it light": phones, touch screens and reduced-motion visitors get no
 * scroll-linked parallax. Keep in step with the LIGHT MOTION block in globals.css.
 */
export const useCalmMotion = () => useMediaQuery("(prefers-reduced-motion: reduce), (max-width: 767px), (pointer: coarse)");

/** A real mouse or trackpad — the only case where hover effects are worth their cost. */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");
