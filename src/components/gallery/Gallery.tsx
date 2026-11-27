"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useLanguage, useUI } from "@/components/providers/LanguageProvider";
import { lockScroll } from "@/components/motion/SmoothScroll";
import { toLocalDigits } from "@/lib/i18n";

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  category?: string;
};

/** Filterable masonry gallery with an accessible, keyboard- and swipe-friendly lightbox. */
export function Gallery({ items, filters }: { items: GalleryPhoto[]; filters?: { id: string; label: string }[] }) {
  const reduce = useReducedMotion();
  const ui = useUI();
  const { lang } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(() => (filter === "all" ? items : items.filter((i) => i.category === filter)), [filter, items]);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length));
    },
    [visible.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? visible[index] : null;

  return (
    <>
      {filters && filters.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label={ui.filterPhotos}>
          {filters.map((f) => (
            <button key={f.id} type="button" className="chip relative" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {filter === f.id && <motion.span layoutId="gallery-chip" className="chip-active" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>
      )}

      <LayoutGroup>
        <motion.ul layout className="masonry">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, i) => (
              <motion.li
                key={item.src + i}
                layout={!reduce}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="card card-hover group block w-full text-left"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setIndex(i);
                  }}
                  aria-label={`${ui.openPhoto}: ${item.alt}`}
                >
                  <span className="card-media block">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                    <span className="absolute inset-0 flex items-end bg-gradient-to-t from-plum-950/85 via-plum-950/10 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="flex w-full translate-y-3 items-center justify-between gap-3 font-semibold text-white transition-transform duration-500 group-hover:translate-y-0">
                        {item.caption ?? item.alt}
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime text-plum-950">
                          <ZoomIn size={18} aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.caption || current.alt}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.figure
                key={current.src + index}
                custom={dir}
                className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 80, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -80, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) step(1);
                  else if (info.offset.x > 80) step(-1);
                }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="90vw"
                  className="pointer-events-none max-h-[78vh] w-auto select-none rounded-2xl object-contain shadow-2xl"
                  loading="eager"
                />
                <figcaption className="mt-4 text-center font-semibold text-white">
                  {current.caption ?? current.alt}
                  <span className="ml-3 text-sm font-normal text-white/60">
                    {toLocalDigits(index! + 1, lang)} / {toLocalDigits(visible.length, lang)}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button type="button" className="lightbox-btn absolute right-4 top-4" onClick={close} aria-label={ui.close} autoFocus>
              <X size={22} aria-hidden="true" />
            </button>
            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-btn absolute left-3 top-1/2 -translate-y-1/2 sm:left-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label={ui.previous}
                >
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lightbox-btn absolute right-3 top-1/2 -translate-y-1/2 sm:right-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label={ui.next}
                >
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
