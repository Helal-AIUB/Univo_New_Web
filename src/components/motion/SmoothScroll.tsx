"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/* Shared instance so overlays (menu, lightbox) can pause scrolling. */
let instance: Lenis | null = null;

export function lockScroll(locked: boolean) {
  if (locked) {
    instance?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    instance?.start();
    document.documentElement.style.overflow = "";
  }
}

export function scrollToTarget(target: string | number) {
  if (instance) instance.scrollTo(target, { offset: -80 });
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

/** Jump to the very top instantly — works with or without Lenis, even while scrolling is locked. */
function jumpToTop() {
  document.documentElement.style.overflow = "";
  if (instance) {
    instance.start();
    instance.scrollTo(0, { immediate: true, force: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Buttery inertia scrolling (Lenis) for mouse/trackpad users only. Touch devices
 * already scroll smoothly, so they skip the per-frame loop; so do reduced-motion users.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
    instance = lenis;
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);

  // New page → always start at the top (unless a #hash was requested).
  // Done before paint, then once more after layout settles, so a smooth
  // scroll still in flight from the previous page can't pull the view back down.
  const prevPath = useRef(pathname);
  const viaHistory = useRef(false);
  useEffect(() => {
    // Back/forward buttons: let the browser restore the old scroll position.
    const onPop = () => (viaHistory.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useIsoLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    if (viaHistory.current) {
      viaHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    jumpToTop();
    const id = requestAnimationFrame(jumpToTop);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
