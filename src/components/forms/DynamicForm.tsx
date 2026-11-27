"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Info, LoaderCircle, Send } from "lucide-react";
import type { FormConfig } from "@/lib/content";
import { site } from "@/lib/content";
import { useUI } from "@/components/providers/LanguageProvider";
import { EMAIL_RE, submitForm, type SubmitResult } from "./submitForm";

type Status = "idle" | "sending" | SubmitResult;

/** Renders any (already localized) form described in the JSON files, with validation and Formspree submission. */
export function DynamicForm({ config }: { config: FormConfig }) {
  const uid = useId();
  const ui = useUI();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const endpoint = (site.forms as Record<string, string>)[config.key] ?? "";

  function validateField(name: string, value: string) {
    const field = config.fields.find((f) => f.name === name);
    if (!field) return "";
    if (field.required && !value.trim()) return ui.required;
    if (field.type === "email" && value && !EMAIL_RE.test(value.trim())) return ui.invalidEmail;
    return "";
  }

  function update(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if ((form.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value) return;

    const next: Record<string, string> = {};
    for (const f of config.fields) {
      const err = validateField(f.name, values[f.name] ?? "");
      if (err) next[f.name] = err;
    }
    setErrors(next);
    const firstError = config.fields.find((f) => next[f.name]);
    if (firstError) {
      document.getElementById(`${uid}-${firstError.name}`)?.focus();
      return;
    }

    setStatus("sending");
    const result = await submitForm(endpoint, {
      ...values,
      _subject: `New ${config.key} message from the Univo website`,
      form: config.key,
    });
    setStatus(result);
    if (result === "success") setValues({});
  }

  const statusMessage: Record<string, { tone: string; text: string; Icon: typeof Info }> = {
    success: { tone: "success", text: config.success, Icon: CircleCheck },
    "not-connected": { tone: "info", text: ui.notConnected, Icon: Info },
    error: { tone: "error", text: ui.error, Icon: CircleAlert },
  };
  const msg = statusMessage[status];

  return (
    <form noValidate onSubmit={onSubmit} className="on-light grid gap-5 sm:grid-cols-2">
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {config.fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const wide = f.type === "textarea" || f.type === "select" || config.fields.length < 4;
        const common = {
          id,
          name: f.name,
          required: f.required,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id}-err` : undefined,
          className: "field-input",
          value: values[f.name] ?? "",
          onBlur: (ev: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
            setErrors((e) => ({ ...e, [f.name]: validateField(f.name, ev.target.value) })),
        };
        return (
          <motion.div
            key={f.name}
            className={`field ${wide ? "sm:col-span-2" : ""}`}
          >
            <label htmlFor={id} className="field-label">
              {f.label}
              {f.required && (
                <span className="req" aria-hidden="true">
                  *
                </span>
              )}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} onChange={(e) => update(f.name, e.target.value)} placeholder={f.placeholder} />
            ) : f.type === "select" ? (
              <select {...common} onChange={(e) => update(f.name, e.target.value)}>
                <option value="">—</option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                onChange={(e) => update(f.name, e.target.value)}
              />
            )}
            <AnimatePresence>
              {err && (
                <motion.p
                  id={`${id}-err`}
                  className="field-error"
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {err}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      <div className="flex flex-col gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-plum btn-shine w-full sm:w-auto sm:self-start" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              {ui.sending}
            </>
          ) : (
            <>
              {config.submit}
              <Send size={17} aria-hidden="true" />
            </>
          )}
        </button>
        <div aria-live="polite">
          <AnimatePresence>
            {msg && (
              <motion.p
                key={status}
                className="form-status"
                data-tone={msg.tone}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <msg.Icon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                {msg.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
