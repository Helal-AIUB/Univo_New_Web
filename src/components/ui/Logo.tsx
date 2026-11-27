"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import { useContent } from "@/components/providers/LanguageProvider";

export function Logo({
  onDark = false,
  className = "h-9 w-auto",
  eager = false,
}: {
  onDark?: boolean;
  className?: string;
  eager?: boolean;
}) {
  const s = useContent(site);
  return (
    <Link href="/" aria-label={`${s.name} — ${s.nav[0].label}`} className="inline-flex shrink-0 items-center">
      <Image
        src={s.logo.src}
        alt={s.logo.alt}
        width={s.logo.width}
        height={s.logo.height}
        loading={eager ? "eager" : "lazy"}
        sizes="160px"
        className={`logo-img ${onDark ? "logo-on-dark" : ""} ${className}`}
      />
    </Link>
  );
}
