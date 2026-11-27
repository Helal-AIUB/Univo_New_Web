/**
 * Sends form data to Formspree (or any endpoint that accepts a POST with
 * JSON response). Returns "not-connected" when no endpoint is configured yet.
 */
export type SubmitResult = "success" | "not-connected" | "error";

export async function submitForm(endpoint: string, data: Record<string, string>): Promise<SubmitResult> {
  if (!endpoint) return "not-connected";
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok ? "success" : "error";
  } catch {
    return "error";
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
