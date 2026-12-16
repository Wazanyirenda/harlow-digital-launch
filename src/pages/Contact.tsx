import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { EnvelopeSimple, MapPin, Phone, Clock } from "@phosphor-icons/react";

const channels = [
  {
    Icon: EnvelopeSimple,
    label: "Email",
    value: "hello@harlowdigital.com",
    href: "mailto:hello@harlowdigital.com",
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

const Contact = () => {
  useScrollReveal();

  const field =
    "w-full rounded-md border border-input bg-white px-4 py-3 text-base text-foreground transition-colors focus:border-foreground focus:outline-none";

  return (
    <div className="min-h-screen bg-paper">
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
                onSubmit={(e) => e.preventDefault()}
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
                    <input id="c-name" type="text" autoComplete="name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-2 block text-meta text-slate">
                      Email address
                    </label>
                    <input id="c-email" type="email" autoComplete="email" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-org" className="mb-2 block text-meta text-slate">
                      Organization
                    </label>
                    <input id="c-org" type="text" autoComplete="organization" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-topic" className="mb-2 block text-meta text-slate">
                      What is this about?
                    </label>
                    <select id="c-topic" className={field} defaultValue="">
                      <option value="" disabled>
                        Select one
                      </option>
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
                    <textarea id="c-msg" rows={5} className={`${field} resize-none`} />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary mt-7 w-full">
                  Send message
                </button>
                <p className="mt-4 text-meta text-slate-2">
                  We will not share your details, and we will not add you to a
                  mailing list.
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
