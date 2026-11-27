"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import { GradientMesh, Rings } from "@/components/ui/Decor";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Newsletter } from "@/components/forms/Newsletter";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { useContent, useLanguage, useUI } from "@/components/providers/LanguageProvider";

export function Footer() {
  const s = useContent(site);
  const ui = useUI();
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const wordOpacity = useTransform(scrollYProgress, [0.3, 1], [0, 1]);
  const socials = s.socials.filter((x) => x.url);
  const { email, phone, phoneHref, address } = s.contact;

  const socialLinks = (className: string) =>
    socials.length > 0 && (
      <div className={`gap-2 ${className}`}>
        {socials.map((x) => (
          <a
            key={x.platform}
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.name} — ${x.label}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-lime hover:text-plum-950"
          >
            <SocialIcon platform={x.platform} />
          </a>
        ))}
      </div>
    );

  return (
    <footer ref={ref} className="theme-plum-deep grain relative overflow-hidden pt-14 pb-6 sm:pt-24 sm:pb-8">
      <GradientMesh />
      <Rings className="pointer-events-none absolute -right-48 -top-48 w-[40rem] text-plum-500/30" strokeWidth={2} />

      <div className="container-x relative">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:gap-8 sm:pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-3 sm:mb-4">{s.newsletter.eyebrow}</p>
            <h2 className="h2 max-w-xl">{s.newsletter.title}</h2>
            <p className="text-soft mt-3">{s.newsletter.text}</p>
          </div>
          <Newsletter />
        </div>

        {/* Brand beside the link columns on desktop; the three columns stay side by side on every screen. */}
        <div className="grid gap-8 py-8 sm:py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-14">
          <div className="grid gap-4 md:grid-cols-2 md:gap-10 lg:block">
            <div>
              <div className="flex items-center justify-between gap-4">
                <Logo onDark className="h-9 w-auto" />
                {socialLinks("flex md:hidden")}
              </div>
              <p className="text-soft mt-4 max-w-sm text-sm">{s.footer.blurb}</p>
            </div>
            <div className="lg:mt-5">
              <ul className="text-soft text-sm">
                {address && (
                  <li className="flex gap-2 py-1.5">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                    {address}
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phoneHref}`} className="flex gap-2 py-1.5 transition hover:text-lime">
                      <Phone size={16} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                      {toLocalDigits(phone, lang)}
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="flex gap-2 break-all py-1.5 transition hover:text-lime">
                      <Mail size={16} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                      {email}
                    </a>
                  </li>
                )}
              </ul>
              {socialLinks("mt-4 hidden md:flex")}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-x-3 border-t border-white/10 pt-7 sm:gap-x-8 lg:border-t-0 lg:pt-0">
            {s.footer.columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="min-w-0">
                <h3 className="footer-heading">{col.title}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="footer-link text-soft">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div data-footer-end className="text-soft flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center text-sm lg:flex-row lg:justify-between lg:text-left">
          <p>
            © {toLocalDigits(s.copyrightYear, lang)} {s.name} · {s.legalName}. {ui.allRights}
          </p>
          <p className="text-xs">
            {ui.registered} · {s.registration.number}
          </p>
          <button type="button" onClick={() => scrollToTarget(0)} className="group inline-flex min-h-11 items-center gap-2 font-semibold hover:text-lime">
            {ui.backToTop}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition group-hover:-translate-y-1 group-hover:bg-lime group-hover:text-plum-950">
              <ArrowUp size={16} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      <motion.p
        aria-hidden="true"
        style={{ y: wordY, opacity: wordOpacity }}
        className="footer-wordmark pointer-events-none mt-8 select-none text-center font-display text-[24vw] font-extrabold leading-[0.75] tracking-[-0.06em] sm:mt-10"
      >
        univo
      </motion.p>
    </footer>
  );
}
