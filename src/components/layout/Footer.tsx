"use client";

import Link from "next/link";
import { ArrowUp, MapPin, Phone } from "lucide-react";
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

  return (
    <footer ref={ref} className="theme-plum-deep grain relative overflow-hidden pt-20 pb-8 sm:pt-28">
      <GradientMesh />
      <Rings className="pointer-events-none absolute -right-48 -top-48 w-[40rem] text-plum-500/30" strokeWidth={2} />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-4">{s.newsletter.eyebrow}</p>
            <h2 className="h2 max-w-xl">{s.newsletter.title}</h2>
            <p className="text-soft mt-3">{s.newsletter.text}</p>
          </div>
          <Newsletter />
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo onDark className="h-9 w-auto" />
            <p className="text-soft mt-5 text-sm">{s.footer.blurb}</p>
            <ul className="text-soft mt-6 space-y-3 text-sm">
              {address && (
                <li className="flex gap-2">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                  {address}
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phoneHref}`} className="flex gap-2 transition hover:text-lime">
                    <Phone size={16} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                    {toLocalDigits(phone, lang)}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="transition hover:text-lime">
                    {email}
                  </a>
                </li>
              )}
            </ul>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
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
            )}
          </div>

          {s.footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-lime">{col.title}</h3>
              <ul className="space-y-3">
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

        <div className="text-soft flex flex-col gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {toLocalDigits(s.copyrightYear, lang)} {s.name} · {s.legalName}. {ui.allRights}
          </p>
          <p className="text-xs">
            {ui.registered} · {s.registration.number}
          </p>
          <button type="button" onClick={() => scrollToTarget(0)} className="group inline-flex items-center gap-2 font-semibold hover:text-lime">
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
        className="footer-wordmark pointer-events-none mt-10 select-none text-center font-display text-[24vw] font-extrabold leading-[0.75] tracking-[-0.06em]"
      >
        univo
      </motion.p>
    </footer>
  );
}
