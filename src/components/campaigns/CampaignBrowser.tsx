"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { CampaignL } from "@/lib/content";
import { toLocalDigits } from "@/lib/i18n";
import { CampaignCard } from "@/components/cards/CampaignCard";
import { useLanguage, useUI } from "@/components/providers/LanguageProvider";

export function CampaignBrowser({
  items,
  categories: allCategories,
}: {
  items: CampaignL[];
  categories: { id: string; label: string }[];
}) {
  const ui = useUI();
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const [active, setActive] = useState("all");
  const visible = active === "all" ? items : items.filter((c) => c.category === active);
  // Only show filter tabs for fields that actually have campaigns.
  const categories = allCategories.filter((cat) => items.some((i) => i.category === cat.id));
  const labelFor = (id: string) => allCategories.find((c) => c.id === id)?.label ?? id;

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label={ui.filterCampaigns}>
        {[{ id: "all", label: ui.all }, ...categories].map((c) => {
          const count = c.id === "all" ? items.length : items.filter((i) => i.category === c.id).length;
          return (
            <button key={c.id} type="button" className="chip relative" aria-pressed={active === c.id} onClick={() => setActive(c.id)}>
              {active === c.id && <motion.span layoutId="campaign-chip" className="chip-active" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">
                {c.label}
                <span className="ml-2 opacity-60">{toLocalDigits(count, lang)}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((c, i) => (
            <motion.li
              key={c.slug}
              layout={!reduce}
              initial={{ opacity: 0, y: 40, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.7, delay: reduce ? 0 : i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <CampaignCard campaign={c} categoryLabel={labelFor(c.category)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
