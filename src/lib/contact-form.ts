/**
 * Contact form submission.
 *
 * The form previously called `preventDefault()` and nothing else, so messages
 * were silently discarded. It now posts to `VITE_CONTACT_ENDPOINT` — any
 * service that accepts a JSON POST works (Formspree, Web3Forms, a Supabase
 * edge function, your own handler).
 *
 * When no endpoint is configured we fall back to opening the visitor's mail
 * client with the message prefilled, so a submission is never lost. That is a
 * worse experience than a real endpoint, but it is honest: the visitor can see
 * their message and send it.
 */

export const CONTACT_EMAIL = "wazama02@gmail.com";

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export function hasContactEndpoint(): boolean {
  return Boolean(ENDPOINT && ENDPOINT.trim());
}

export interface ContactFields {
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
  /** Hidden field; real people leave it empty */
  website?: string;
}

export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: ContactFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.name.trim()) e.name = "Please tell us your name.";
  if (!f.email.trim()) e.email = "We need an email address to reply to.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "That does not look like an email address.";
  if (!f.message.trim()) e.message = "Please tell us what you need.";
  else if (f.message.trim().length < 20)
    e.message = "A little more detail helps us route this to the right engineer.";
  return e;
}

function mailtoFallback(f: ContactFields) {
  const body = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.organization ? `Organization: ${f.organization}` : null,
    f.topic ? `Topic: ${f.topic}` : null,
    "",
    f.message,
  ]
    .filter(Boolean)
    .join("\n");

  const subject = f.topic ? `Enquiry: ${f.topic}` : "Website enquiry";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/* A flat shape rather than a discriminated union: this project builds with
   `strictNullChecks` off, where TypeScript will not narrow a union by its
   discriminant, so `result.error` would not type-check in the failure branch. */
export interface SubmitResult {
  ok: boolean;
  via?: "endpoint" | "mail-client";
  error?: string;
}

export async function submitContact(f: ContactFields): Promise<SubmitResult> {
  // Honeypot: a bot filling every field trips this and we drop it quietly.
  if (f.website) return { ok: true, via: "endpoint" };

  if (!hasContactEndpoint()) {
    mailtoFallback(f);
    return { ok: true, via: "mail-client" };
  }

  try {
    const res = await fetch(ENDPOINT!, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: f.name.trim(),
        email: f.email.trim(),
        organization: f.organization.trim(),
        topic: f.topic,
        message: f.message.trim(),
        _subject: f.topic ? `Enquiry: ${f.topic}` : "Website enquiry",
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        error: `The form service rejected the message (${res.status}). Please email us directly.`,
      };
    }
    return { ok: true, via: "endpoint" };
  } catch {
    return {
      ok: false,
      error: "We could not reach the form service. Please check your connection, or email us directly.",
    };
  }
}
