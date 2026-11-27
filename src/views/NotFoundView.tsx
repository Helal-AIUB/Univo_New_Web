"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { useContent, useLanguage } from "@/components/providers/LanguageProvider";
import { GradientMesh, Leaves, Rings } from "@/components/ui/Decor";
import { Magnetic } from "@/components/motion/Effects";

export function NotFoundView() {
  const nf = useContent(site.notFound);
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  return (
    <section className="theme-plum grain relative flex min-h-svh items-center overflow-hidden pt-[var(--nav-h)]">
      <GradientMesh />
      <Rings className="pointer-events-none absolute left-1/2 top-1/2 w-[48rem] -translate-x-1/2 -translate-y-1/2 text-plum-300/25" strokeWidth={2} />
      <Leaves />
      <div className="container-x relative flex flex-col items-center py-20 text-center">
        <motion.p
          className="highlight font-display text-[clamp(7rem,28vw,16rem)] font-extrabold leading-none tracking-tighter"
          animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, -2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          {toLocalDigits(nf.code, lang)}
        </motion.p>
        <h1 className="h2 mt-4 max-w-2xl">{nf.title}</h1>
        <p className="lead text-soft mt-5">{nf.text}</p>
        <Magnetic className="mt-10">
          <Link href="/" className="btn btn-lime btn-shine">
            <ArrowLeft size={18} aria-hidden="true" />
            {nf.button}
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
