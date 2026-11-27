"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { localize, type Lang, type Localized } from "@/lib/i18n";
import { ui as uiRaw } from "@/lib/content";

/**
 * Site-wide language state. The page is pre-rendered in English (best for
 * SEO); a visitor's saved choice switches every text instantly on the client.
 */
const STORAGE_KEY = "univo-lang";
const EVENT = "univo-lang-change";

function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}
function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

type Ctx = { lang: Lang; toggle: () => void };
const LanguageContext = createContext<Ctx>({ lang: "en", toggle: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Lang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dataset.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, readLang() === "en" ? "bn" : "en");
    } catch {
      /* storage blocked */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return <LanguageContext.Provider value={{ lang, toggle }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

/** Returns `data` with every { en, bn } pair resolved to the active language. */
export function useContent<T>(data: T): Localized<T> {
  const { lang } = useLanguage();
  return useMemo(() => localize(data, lang), [data, lang]);
}

/** Shorthand for the shared interface words in data/ui.json. */
export const useUI = () => useContent(uiRaw);
