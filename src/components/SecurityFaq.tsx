import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, ArrowUpRight } from "@phosphor-icons/react";

const faqs = [
  {
    q: "How quickly can you start an engagement?",
    a: "Scoping usually takes two to three working days. Testing engagements typically start within two weeks of a signed scope. Incident response for retained clients starts immediately, under the response time agreed in the retainer.",
  },
  {
    q: "Do you test production systems?",
    a: "Where it is safe to do so, and only under a written rules-of-engagement document that you sign. It names the in-scope targets, the testing window, the techniques excluded, and a named contact on both sides who can stop the test at any point.",
  },
  {
    q: "What do we actually receive at the end?",
    a: "An executive summary written for a board, a technical report with reproduction steps and evidence for each finding, a prioritised remediation plan, and a retest of the fixes at no extra cost within 90 days.",
  },
  {
    q: "How do you handle the data you see during testing?",
    a: "Findings and evidence are held in an encrypted store, access is limited to the engineers on your engagement, and everything is destroyed on a schedule you set. We sign your NDA, and we will work to your data residency requirements.",
  },
  {
    q: "Are your engineers certified?",
    a: "Our testing team holds OSCP, CREST and CEH certifications, and our governance consultants are ISO 27001 Lead Implementers. We will name the specific engineers on your engagement before you sign.",
  },
  {
    q: "Can you work with our existing security tooling?",
    a: "Yes. We work with the SIEM, EDR and cloud-native tooling you already own rather than requiring a migration. Where a gap genuinely needs new tooling, we say so and explain why.",
  },
];

/**
 * The questions procurement and security leads ask before they will engage.
 * Answering them on the page removes a round of email and signals that the
 * firm has done this before.
 */
const SecurityFaq = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="shell">
      <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow mb-4 text-sage-deep">Before you engage</p>
            <h2 className="mb-5 text-h2 text-foreground">
              Questions we are asked first.
            </h2>
            <p className="mb-7 text-base leading-relaxed text-slate">
              If something here is not covered, ask us directly — you will get
              an engineer on the call, not an account manager.
            </p>
            <Link to="/contact" className="btn btn-outline btn-sm">
              Ask a question
              <ArrowUpRight size={14} weight="bold" />
            </Link>
          </div>

          <ul className="reveal d1">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <li key={faq.q} className="border-t border-border last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-h4 text-foreground">{faq.q}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-2 text-foreground">
                      {isOpen ? (
                        <Minus size={14} weight="bold" />
                      ) : (
                        <Plus size={14} weight="bold" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="max-w-[60ch] pb-6 pr-12 text-small leading-relaxed text-slate">
                      {faq.a}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SecurityFaq;
