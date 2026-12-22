import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";

type Tone = "feature" | "accent" | "plain";

interface Capability {
  idx: string;
  title: string;
  body: string;
  /** Technical annotation — more convincing than a decorative icon */
  specs: { k: string; v: string }[];
  tone: Tone;
  span: string;
  image?: string;
  stat?: { value: string; label: string };
}

/**
 * Deliberately uneven, and deliberately icon-free.
 *
 * Decorative duotone icons are the clearest tell of a template: Palantir, the
 * reference for this, uses none at all — structure comes from monospace
 * indices, hairline rules, hard specifications and desaturated photography.
 * Each discipline here carries real metadata (duration, deliverable, the
 * standard it maps to) in place of a glyph, because a buyer evaluating a
 * security firm is reading for those, not looking at a shield.
 */
const capabilities: Capability[] = [
  {
    idx: "01",
    title: "Penetration testing",
    body: "Black-box, grey-box and white-box testing against web, mobile, API, cloud and internal network targets. Every finding arrives with a reproduction path and a fix — not a CVSS score and a shrug.",
    specs: [
      { k: "Typical engagement", v: "2–4 weeks" },
      { k: "Deliverable", v: "Technical report, exec summary, retest" },
      { k: "Methodology", v: "OWASP ASVS / PTES" },
    ],
    tone: "feature",
    span: "md:col-span-2 lg:col-span-2 lg:row-span-2",
    image:
      "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=1200",
    stat: { value: "90 days", label: "Free retest of every fix" },
  },
  {
    idx: "02",
    title: "Vulnerability assessment",
    body: "Continuous authenticated scanning, triaged by engineers so you see the handful of issues that matter this week.",
    specs: [
      { k: "Cadence", v: "Continuous" },
      { k: "Output", v: "Ranked remediation queue" },
    ],
    tone: "plain",
    span: "",
  },
  {
    idx: "03",
    title: "Incident response",
    body: "Retained IR with an agreed response time. Containment, forensic timeline, and a report your board and your regulator can both read.",
    specs: [
      { k: "Response", v: "Agreed in retainer" },
      { k: "Output", v: "Forensic timeline, root cause" },
    ],
    tone: "plain",
    span: "",
  },
  {
    idx: "04",
    title: "Managed detection & response",
    body: "Log collection, detection engineering and round-the-clock monitoring tuned to your environment — so alerts correspond to real risk instead of filling a queue.",
    specs: [
      { k: "Coverage", v: "24/7/365" },
      { k: "Stack", v: "Works with your existing SIEM / EDR" },
    ],
    tone: "accent",
    span: "md:col-span-2",
    stat: { value: "24/7", label: "Monitored and triaged" },
  },
  {
    idx: "05",
    title: "Security architecture review",
    body: "Design-stage review of identity, segmentation, secrets and data flows, with threat models recorded against the decisions that produced them.",
    specs: [
      { k: "Stage", v: "Pre-build / pre-migration" },
      { k: "Output", v: "Threat model, decision record" },
    ],
    tone: "plain",
    span: "",
  },
  {
    idx: "06",
    title: "Compliance readiness",
    body: "Gap analysis and remediation for ISO 27001, PCI DSS, SOC 2 and Zambia's Data Protection Act, mapped to controls you already hold.",
    specs: [
      { k: "Frameworks", v: "ISO 27001, PCI DSS, SOC 2, DPA" },
      { k: "Output", v: "Control-mapped gap register" },
    ],
    tone: "plain",
    span: "",
  },
  {
    idx: "07",
    title: "Cloud security posture",
    body: "Hardening of AWS, Azure and Google Cloud estates: public exposure, over-permissive roles, unencrypted stores and drift from your own baseline.",
    specs: [
      { k: "Platforms", v: "AWS, Azure, GCP" },
      { k: "Baseline", v: "CIS Benchmarks" },
    ],
    tone: "plain",
    span: "",
  },
  {
    idx: "08",
    title: "Security awareness",
    body: "Phishing simulation and role-based training for staff and executives, measured by behaviour change rather than completion rates.",
    specs: [
      { k: "Measure", v: "Click and report rate over time" },
      { k: "Audience", v: "All staff, plus exec briefings" },
    ],
    tone: "plain",
    span: "",
  },
];

const toneClass: Record<Tone, string> = {
  feature: "on-ink text-white",
  accent: "bg-sage text-ink",
  plain: "bg-white border border-border",
};

const SecurityCapabilities = () => (
  <section id="capabilities" className="shell">
    <div className="mx-auto mt-3 max-w-[var(--container)]">
      <div className="mb-8 grid gap-6 px-1 md:mb-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="reveal max-w-[44rem]">
          <p className="eyebrow mb-4 text-sage-deep">Security capabilities</p>
          <h2 className="mb-4 text-h2 text-foreground">
            Eight disciplines, one accountable team.
          </h2>
          <p className="text-lead leading-relaxed text-slate">
            Offensive testing, defensive monitoring and the governance work that
            keeps auditors satisfied — with one named engineer who stays with
            the engagement from scoping through remediation.
          </p>
        </div>
        <Link
          to="/services/cybersecurity"
          className="reveal btn btn-outline btn-sm shrink-0"
        >
          Full security practice
          <ArrowUpRight size={14} weight="bold" />
        </Link>
      </div>

      <div className="grid auto-rows-[minmax(0,auto)] gap-3 md:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((cap, i) => (
          <article
            key={cap.idx}
            className={`reveal reveal-up d${(i % 4) + 1} block ${cap.span} ${toneClass[cap.tone]} group relative isolate flex flex-col justify-between overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7 ${
              cap.tone === "feature" ? "bg-ink lg:p-9" : ""
            }`}
          >
            {/* Desaturated photography, so imagery never introduces a colour */}
            {cap.image && (
              <>
                <img
                  src={cap.image}
                  alt=""
                  loading="lazy"
                  aria-hidden
                  className="absolute inset-0 -z-10 h-full w-full object-cover grayscale transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10"
                  style={{
                    background:
                      "linear-gradient(to top, hsl(0 0% 4% / 0.95) 25%, hsl(0 0% 4% / 0.75) 65%, hsl(0 0% 4% / 0.55) 100%)",
                  }}
                />
              </>
            )}

            <div className="relative">
              {/* Monospace index in place of a glyph */}
              <div
                className={`mb-5 flex items-center gap-3 border-b pb-3 ${
                  cap.tone === "feature"
                    ? "border-white/25"
                    : cap.tone === "accent"
                      ? "border-ink/20"
                      : "border-border"
                }`}
              >
                <span
                  className={`font-mono text-[0.6875rem] tracking-[0.1em] ${
                    cap.tone === "feature"
                      ? "text-white/70"
                      : cap.tone === "accent"
                        ? "text-ink/70"
                        : "text-slate-2"
                  }`}
                >
                  {cap.idx}
                </span>
                <span
                  aria-hidden
                  className={`h-px flex-1 ${
                    cap.tone === "feature"
                      ? "bg-white/25"
                      : cap.tone === "accent"
                        ? "bg-ink/20"
                        : "bg-border"
                  }`}
                />
              </div>

              <h3
                className={`mb-2.5 ${cap.tone === "feature" ? "text-h2 text-white" : "text-h4 text-foreground"}`}
              >
                {cap.title}
              </h3>

              <p
                className={`leading-relaxed ${
                  cap.tone === "feature" ? "max-w-[44ch] text-base" : "text-small"
                } ${
                  cap.tone === "feature"
                    ? "text-white/80"
                    : cap.tone === "accent"
                      ? "text-ink/85"
                      : "text-slate"
                }`}
              >
                {cap.body}
              </p>
            </div>

            <div className="relative mt-6">
              {cap.stat && (
                <div
                  className={`mb-5 border-t pt-4 ${
                    cap.tone === "feature" ? "border-white/25" : "border-ink/20"
                  }`}
                >
                  <p
                    className={`font-mono text-h3 ${cap.tone === "feature" ? "text-white" : "text-ink"}`}
                  >
                    {cap.stat.value}
                  </p>
                  <p
                    className={`mt-0.5 text-meta ${cap.tone === "feature" ? "text-white/80" : "text-ink/75"}`}
                  >
                    {cap.stat.label}
                  </p>
                </div>
              )}

              {/* Specifications, read as a datasheet rather than decoration */}
              <dl className="space-y-1.5">
                {cap.specs.map((spec) => (
                  <div
                    key={spec.k}
                    className={`flex items-baseline justify-between gap-4 border-t pt-1.5 text-[0.6875rem] ${
                      cap.tone === "feature"
                        ? "border-white/15"
                        : cap.tone === "accent"
                          ? "border-ink/15"
                          : "border-border"
                    }`}
                  >
                    <dt
                      className={`font-mono tracking-[0.04em] ${
                        cap.tone === "feature"
                          ? "text-white/60"
                          : cap.tone === "accent"
                            ? "text-ink/65"
                            : "text-slate-2"
                      }`}
                    >
                      {spec.k}
                    </dt>
                    <dd
                      className={`text-left sm:text-right ${
                        cap.tone === "feature"
                          ? "text-white/90"
                          : cap.tone === "accent"
                            ? "text-ink"
                            : "text-foreground"
                      }`}
                    >
                      {spec.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SecurityCapabilities;
