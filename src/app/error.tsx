"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { useUI } from "@/components/providers/LanguageProvider";

/** If a page crashes, visitors keep the menu and footer and can try again. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const ui = useUI();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="theme-plum relative flex min-h-svh items-center pt-[var(--nav-h)]">
      <div className="container-x flex flex-col items-center py-20 text-center" role="alert">
        <h1 className="h2 max-w-2xl">{ui.crashTitle}</h1>
        <p className="lead text-soft mt-5">{ui.crashText}</p>
        <button type="button" onClick={() => retry()} className="btn btn-lime btn-shine mt-10">
          <RotateCcw size={18} aria-hidden="true" />
          {ui.retry}
        </button>
      </div>
    </section>
  );
}
