"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ArrowUpRight, HandHeart, MapPin, Menu, Phone, X } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { Magnetic } from "@/components/motion/Effects";
import { lockScroll } from "@/components/motion/SmoothScroll";
import { useContent, useLanguage, useUI } from "@/components/providers/LanguageProvider";

export function Navbar() {
  const pathname = usePathname();
  const { toggle, lang } = useLanguage();
  const s = useContent(site);
  const ui = useUI();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Solid background after scrolling; hide on scroll-down, reveal on scroll-up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 400 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation (state adjusted during render, per React docs).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const trigger = menuButton.current;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const socials = s.socials.filter((x) => x.url);

  return (
    <>
      <a href="#main" className="skip-link">
        {ui.skip}
      </a>
      <header className="nav-shell" data-scrolled={scrolled} data-hidden={hidden && !open}>
        <div className="container-x flex items-center justify-between gap-6">
          <Logo eager className="h-7 w-auto min-[400px]:h-8 sm:h-9" />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="nav-pill flex items-center gap-1">
              {s.nav
                .filter((n) => n.href !== "/")
                .map((item) => (
                  <li key={item.href} className="relative">
                    <Link href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                      {isActive(item.href) && (
                        <motion.span layoutId="nav-active" className="nav-active" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                      )}
                      <span className="relative">{item.label}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <button type="button" onClick={toggle} className="lang-toggle" aria-label={ui.languageLabel} title={ui.languageLabel}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={lang}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="inline-block"
                >
                  {ui.languageButton}
                </motion.span>
              </AnimatePresence>
            </button>
            {/* Donate stays visible on phones (≥360px) — most visitors are on mobile. */}
            <Magnetic className="hidden min-[360px]:inline-flex">
              <Link href={s.headerCta.href} className={`btn btn-sm btn-shine ${scrolled ? "btn-plum" : "btn-lime"}`}>
                {s.headerCta.label}
                <ArrowUpRight size={16} className="hidden sm:block" aria-hidden="true" />
              </Link>
            </Magnetic>
            <button
              ref={menuButton}
              type="button"
              className="-mr-2 grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/10 xl:hidden"
              aria-label={ui.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={ui.menu}
            className="mobile-menu"
            data-lenis-prevent
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at 100% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <GradientMesh />
            <Rings className="pointer-events-none absolute -bottom-40 -right-40 w-[34rem] text-plum-500/40" />
            <div className="container-x relative flex h-[var(--nav-h)] shrink-0 items-center justify-between">
              <Logo onDark className="h-8 w-auto" />
              <div className="flex items-center gap-2">
                <button type="button" onClick={toggle} className="lang-toggle" aria-label={ui.languageLabel}>
                  {ui.languageButton}
                </button>
                <button
                  type="button"
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:rotate-90 hover:bg-lime hover:text-plum-950"
                  aria-label={ui.close}
                  onClick={() => setOpen(false)}
                  autoFocus
                >
                  <X size={26} aria-hidden="true" />
                </button>
              </div>
            </div>
            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center gap-4 py-5">
              <p className="eyebrow">{ui.explore}</p>
              <ul className="menu-grid">
                {s.nav.map((item, i) => (
                  <li key={item.href} className="enter-up" style={{ "--d": `${0.18 + i * 0.04}s` } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      className="menu-tile"
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className="menu-ico">
                        <Icon name={item.icon} size={19} />
                      </span>
                      <ArrowUpRight size={16} className="menu-arrow" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="enter-up grid grid-cols-2 gap-2.5" style={{ "--d": "0.5s" } as React.CSSProperties}>
                <Link href={s.headerCta.href} className={`btn btn-lime btn-shine ${s.contact.phone ? "" : "col-span-2"}`} onClick={() => setOpen(false)}>
                  <HandHeart size={18} aria-hidden="true" />
                  {s.headerCta.label}
                </Link>
                {s.contact.phone && (
                  <a href={`tel:${s.contact.phoneHref}`} className="btn btn-ghost">
                    <Phone size={17} aria-hidden="true" />
                    {ui.call}
                  </a>
                )}
              </div>
            </nav>

            <div className="container-x enter-up relative flex flex-wrap items-center justify-between gap-3 pb-7 text-sm text-cream/75" style={{ "--d": "0.58s" } as React.CSSProperties}>
              <p className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-lime" aria-hidden="true" />
                {s.contact.address}
              </p>
              {socials.length > 0 && (
                <div className="flex gap-2">
                  {socials.map((x) => (
                    <a
                      key={x.platform}
                      href={x.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.name} — ${x.label}`}
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream transition hover:bg-lime hover:text-plum-950"
                    >
                      <SocialIcon platform={x.platform} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
