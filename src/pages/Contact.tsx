import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  EnvelopeSimple,
  MapPin,
  Phone,
  Clock,
  CheckCircle,
  WarningCircle,
  CircleNotch,
} from "@phosphor-icons/react";
import {
  CONTACT_EMAIL,
  hasContactEndpoint,
  submitContact,
  validate,
  type ContactFields,
  type FieldErrors,
} from "@/lib/contact-form";

const channels = [
  {
    Icon: EnvelopeSimple,
    label: "Email",
    value: "wazama02@gmail.com",
    href: "mailto:wazama02@gmail.com",
    note: "General enquiries and scoping",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+260 764 442 745",
    href: "tel:+260764442745",
    note: "Monday to Friday, 08:00–17:00 CAT",
  },
  {
    Icon: MapPin,
    label: "Office",
    value: "Lusaka, Zambia",
    note: "Visits by appointment",
  },
];

const expectations = [
  { k: "First reply", v: "Within one business day" },
  { k: "Scoping call", v: "30 minutes, with an engineer" },
  { k: "Written summary", v: "Within three business days" },
  { k: "Cost", v: "None, and no obligation" },
];

const EMPTY: ContactFields = {
  name: "",
  email: "",
  organization: "",
  topic: "",
  message: "",
  website: "",
};

const Contact = () => {
  useScrollReveal();

  const [fields, setFields] = useState<ContactFields>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [notice, setNotice] = useState("");

  const set = (k: keyof ContactFields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      setNotice("Please check the highlighted fields.");
      return;
    }

    setStatus("sending");
    setNotice("");
    const result = await submitContact(fields);

    if (!result.ok) {
      setStatus("error");
      setNotice(result.error);
      return;
    }

    setStatus("sent");
    setFields(EMPTY);
    setNotice(
      result.via === "mail-client"
        ? "Your mail app should have opened with the message ready to send. If it did not, email us directly."
        : "Thank you — we will reply within one business day.",
    );
  };

  const field =
    "w-full rounded-md border border-input bg-white px-4 py-3 text-base text-foreground transition-colors focus:border-foreground focus:outline-none";

  return (
    <div className="min-h-screen bg-paper">
      <Seo
        title="Contact Our Cybersecurity Team"
        description="Book a free 30-minute call with a security engineer, not a salesperson. Penetration testing, incident response and compliance enquiries across Zambia, Sub-Saharan Africa and the UAE."
        path="/contact"
      />
      <SiteHeader />

      <section className="shell pt-3">
        <div className="block block-white mx-auto max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left */}
            <div className="reveal">
              <p className="eyebrow mb-5 text-sage-deep">Contact us</p>
              <h1 className="mb-6 text-h1 text-foreground">
                Bring us the problem you cannot afford to get wrong.
              </h1>
              <p className="mb-10 max-w-[44ch] text-lead leading-relaxed text-slate">
                Whether you need a security assessment, a stronger cyber
                posture, or a resilient execution roadmap, we will help you
                define the next decisive move.
              </p>

              <div className="mb-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-1">
                {channels.map((c) => {
                  const inner = (
                    <>
                      <c.Icon
                        size={19}
                        weight="duotone"
                        className="mt-0.5 shrink-0 text-sage-deep"
                      />
                      <div className="min-w-0">
                        <div className="text-meta text-slate-2">{c.label}</div>
                        <div className="text-base text-foreground">{c.value}</div>
                        <div className="mt-0.5 text-meta text-slate-2">{c.note}</div>
                      </div>
                    </>
                  );
                  return c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      className="flex items-start gap-4 bg-white p-5 transition-colors hover:bg-paper-2"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={c.label} className="flex items-start gap-4 bg-white p-5">
                      {inner}
                    </div>
                  );
                })}
              </div>

              {/* What happens next */}
              <div className="on-ink block block-ink p-7">
                <div className="mb-5 flex items-center gap-2.5">
                  <Clock size={18} weight="duotone" className="text-white" />
                  <h2 className="text-h4 text-white">What happens next</h2>
                </div>
                <dl>
                  {expectations.map((e) => (
                    <div
                      key={e.k}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-white/15 py-3 last:border-b"
                    >
                      <dt className="font-mono text-[0.75rem] tracking-[0.04em] text-white/65">
                        {e.k}
                      </dt>
                      <dd className="text-small text-white">{e.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right — form */}
            <div className="reveal reveal-right">
              <form
                className="block border border-border p-7 md:p-9"
                onSubmit={onSubmit}
                noValidate
              >
                <h2 className="mb-1 text-h3 text-foreground">Send us a message</h2>
                <p className="mb-7 text-small text-slate">
                  Tell us roughly what you need. An engineer will read it.
                </p>

                <div className="space-y-5">
                  <div>
                    <label htmlFor="c-name" className="mb-2 block text-meta text-slate">
                      Full name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      autoComplete="name"
                      value={fields.name}
                      onChange={set("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "c-name-err" : undefined}
                      className={`${field} ${errors.name ? "border-destructive" : ""}`}
                    />
                    {errors.name && (
                      <p id="c-name-err" className="mt-1.5 text-meta text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="mb-2 block text-meta text-slate">
                      Email address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      value={fields.email}
                      onChange={set("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "c-email-err" : undefined}
                      className={`${field} ${errors.email ? "border-destructive" : ""}`}
                    />
                    {errors.email && (
                      <p id="c-email-err" className="mt-1.5 text-meta text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-org" className="mb-2 block text-meta text-slate">
                      Organization <span className="text-slate-2">(optional)</span>
                    </label>
                    <input
                      id="c-org"
                      type="text"
                      autoComplete="organization"
                      value={fields.organization}
                      onChange={set("organization")}
                      className={field}
                    />
                  </div>

                  <div>
                    <label htmlFor="c-topic" className="mb-2 block text-meta text-slate">
                      What is this about?
                    </label>
                    <select
                      id="c-topic"
                      className={field}
                      value={fields.topic}
                      onChange={set("topic")}
                    >
                      <option value="">Select one</option>
                      <option>Penetration testing</option>
                      <option>Incident response</option>
                      <option>Managed detection &amp; response</option>
                      <option>Compliance readiness</option>
                      <option>Cloud &amp; infrastructure</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="mb-2 block text-meta text-slate">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={fields.message}
                      onChange={set("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "c-msg-err" : undefined}
                      className={`${field} resize-none ${errors.message ? "border-destructive" : ""}`}
                    />
                    {errors.message && (
                      <p id="c-msg-err" className="mt-1.5 text-meta text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Honeypot — hidden from people, tempting to bots */}
                <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
                  <label htmlFor="c-website">Website</label>
                  <input
                    id="c-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.website}
                    onChange={set("website")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <CircleNotch size={16} weight="bold" className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send message"
                  )}
                </button>

                {/* Live region so screen readers hear the outcome */}
                <div aria-live="polite" className="min-h-[1.5rem]">
                  {status === "sent" && notice && (
                    <p className="mt-4 flex items-start gap-2 text-small text-foreground">
                      <CheckCircle size={17} weight="duotone" className="mt-0.5 shrink-0 text-sage-deep" />
                      {notice}
                    </p>
                  )}
                  {status === "error" && notice && (
                    <p className="mt-4 flex items-start gap-2 text-small text-destructive">
                      <WarningCircle size={17} weight="duotone" className="mt-0.5 shrink-0" />
                      {notice}
                    </p>
                  )}
                </div>

                <p className="mt-4 text-meta text-slate-2">
                  We will not share your details, and we will not add you to a
                  mailing list. Prefer email?{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-foreground underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
