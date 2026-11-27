"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { contact, site, socialUrl, type FormConfig } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage } from "@/components/providers/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { DynamicForm } from "@/components/forms/DynamicForm";
import { Tilt } from "@/components/motion/Effects";

export function ContactView() {
  const c = useContent(contact);
  const s = useContent(site);
  const { lang } = useLanguage();
  const { email, phone, phoneHref, phoneNote, address, mapQuery } = s.contact;
  const socials = s.socials.filter((x) => x.url);
  const facebook = socialUrl("facebook");
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  const info = [
    phone && { Icon: Phone, label: toLocalDigits(phone, lang), note: phoneNote, href: `tel:${phoneHref}` },
    email
      ? { Icon: Mail, label: email, note: "", href: `mailto:${email}` }
      : facebook && { Icon: Mail, label: c.fallbackEmailText, note: "", href: facebook },
    address && { Icon: MapPin, label: address, note: "", href: "" },
  ].filter(Boolean) as { Icon: typeof MapPin; label: string; note: string; href: string }[];

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} />

      <section className="section theme-sand" aria-label={c.form.title}>
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <Reveal className="card p-6 sm:p-10" y={50}>
            <h2 className="h3 mb-8">{c.form.title}</h2>
            <DynamicForm config={c.form as FormConfig} />
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1} y={50}>
              <Tilt className="group rounded-[var(--radius-card)]" max={5}>
                <div className="card p-7">
                  <h2 className="h3 mb-6">{c.infoTitle}</h2>
                  <ul className="space-y-4">
                    {info.map(({ Icon, label, note, href }) => (
                      <li key={label} className="flex items-center gap-4">
                        <span className="icon-bubble tone-lime h-12 w-12">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <div>
                          {href ? (
                            <a
                              href={href}
                              className="font-semibold transition hover:text-plum-500"
                              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            >
                              {label}
                            </a>
                          ) : (
                            <span className="font-semibold">{label}</span>
                          )}
                          {note && <p className="text-soft text-sm">{note}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {socials.length > 0 && (
                    <>
                      <h3 className="mb-4 mt-8 text-sm font-bold uppercase tracking-[0.14em] text-plum-500">{c.socialTitle}</h3>
                      <div className="flex gap-2">
                        {socials.map((x) => (
                          <a
                            key={x.platform}
                            href={x.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${s.name} — ${x.label}`}
                            className="grid h-12 w-12 place-items-center rounded-full bg-plum-900 text-cream transition hover:-translate-y-1 hover:bg-plum-500"
                          >
                            <SocialIcon platform={x.platform} />
                          </a>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </Tilt>
            </Reveal>

            <Reveal delay={0.2} className="card overflow-hidden" y={50}>
              <iframe title={c.mapTitle} src={mapSrc} className="block aspect-[4/3] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
