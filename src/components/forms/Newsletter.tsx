"use client";

import { useId, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { site } from "@/lib/content";
import { useContent, useUI } from "@/components/providers/LanguageProvider";
import { EMAIL_RE, submitForm, type SubmitResult } from "./submitForm";

export function Newsletter() {
  const id = useId();
  const ui = useUI();
  const n = useContent(site.newsletter);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | SubmitResult>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(ui.invalidEmail);
      return;
    }
    setError("");
    setStatus("sending");
    const res = await submitForm(site.forms.newsletter, { email, _subject: "New newsletter subscriber", form: "newsletter" });
    setStatus(res);
    if (res === "success") setEmail("");
  }

  const message =
    status === "success" ? n.success : status === "not-connected" ? ui.notConnected : status === "error" ? ui.error : "";

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md">
      <label htmlFor={id} className="sr-only">
        {n.placeholder}
      </label>
      <div className="newsletter-shell">
        <input
          id={id}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={n.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="newsletter-input"
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-msg`}
        />
        <button type="submit" className="btn btn-lime shrink-0 px-5" aria-label={n.button} disabled={status === "sending"}>
          <span className="hidden sm:inline">{n.button}</span>
          {status === "sending" ? (
            <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight size={18} aria-hidden="true" />
          )}
        </button>
      </div>
      <p id={`${id}-msg`} aria-live="polite" className={`mt-3 min-h-[1.25rem] text-sm font-semibold ${error ? "text-[#ffb4a8]" : "text-lime"}`}>
        {error || message}
      </p>
    </form>
  );
}
