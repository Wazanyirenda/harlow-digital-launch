import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star, CheckCircle, Lightbulb, TrendUp } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 10, label: "Clients served", suffix: "+" },
  { value: 20, label: "Projects delivered", suffix: "+" },
  { value: 5, label: "Team members", suffix: "+" },
  { value: 5, label: "Years of excellence", suffix: "" },
];

const credentials = [
  { k: "OSCP", v: "Offensive Security Certified Professional" },
  { k: "CREST", v: "Registered penetration tester" },
  { k: "CEH", v: "Certified Ethical Hacker" },
  { k: "ISO 27001", v: "Lead Implementer" },
  { k: "AWS", v: "Solutions Architect – Associate" },
  { k: "Azure", v: "Administrator Associate" },
];

const locations = [
  {
    city: "Lusaka, Zambia",
    role: "Headquarters",
    note: "Delivery, engineering and client teams. Registered and operating under Zambian law.",
  },
  {
    city: "Sub-Saharan Africa",
    role: "Regional delivery",
    note: "Engagements across the region, with remote and on-site delivery depending on what the work requires.",
  },
  {
    city: "United Arab Emirates",
    role: "Gulf operations",
    note: "Serving clients with Gulf operations and cross-border data residency requirements.",
  },
];

const values = [
  { title: "Raise the standard", desc: "We build at a level that can survive real pressure - scale, scrutiny, and mission-critical usage.", Icon: Star },
  { title: "Own the outcome", desc: "We do not hide behind process. We take responsibility for results, reliability, and long-term performance.", Icon: CheckCircle },
  { title: "Invent with purpose", desc: "We use new technology when it creates leverage, not for novelty. Every choice must move capability forward.", Icon: Lightbulb },
  { title: "Compounding impact", desc: "Our goal is durable advantage: better execution speed, stronger controls, and systems that keep improving.", Icon: TrendUp },
];

const CountUpStat = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const statRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = statRef.current;
    if (!node) return;

    const animate = () => {
      const duration = 2200;
      const start = performance.now();

      const tick = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={statRef} className="font-head text-[2.5rem] font-extrabold leading-none text-brand md:text-[2.75rem]">
      {count}
      {suffix}
    </div>
  );
};

const About = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-paper">
      <Seo
        title="About Our Cybersecurity Team in Lusaka"
        description="Harlow Digital is a cybersecurity and technology consultancy in Lusaka, Zambia. OSCP and CREST-certified engineers delivering penetration testing, incident response and ISO 27001 readiness across Sub-Saharan Africa and the UAE."
        path="/about"
      />
      <SiteHeader />

      <PageHero
        eyebrow="About us"
        title="Building systems for the next decade, not the next quarter"
        description="Harlow Digital is a technology consultancy headquartered in Lusaka, Zambia. We engineer critical digital capability for organizations operating where failure is expensive and speed matters."
      >
        <p className="mt-5 max-w-[48rem] text-base leading-relaxed text-slate">
          Our work spans public institutions, private enterprises, and ambitious
          teams that expect measurable performance. From cybersecurity and cloud
          operations to enterprise systems and digital platforms, we deliver
          outcomes that compound: faster execution, lower risk, and stronger
          decision quality.
        </p>
      </PageHero>

      {/* Story */}
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div className="reveal">
              <p className="eyebrow mb-4 text-sage-deep">Our thesis</p>
              <h2 className="mb-5 text-h2 text-foreground">What we are building</h2>
              <p className="mb-4 text-base leading-relaxed text-slate">
                We believe the next decade will belong to organizations that can
                execute with precision at scale. That is why we build
                infrastructure and platforms that remain stable under pressure,
                secure by default, and ready for rapid growth.
              </p>
              <p className="text-base leading-relaxed text-slate">
                Our approach combines technical depth with operational rigor. We
                work directly with leadership and delivery teams to map hard
                constraints, prioritize high-leverage moves, and execute with
                discipline.
              </p>
            </div>

            <div className="reveal reveal-right on-ink block block-ink p-7 md:p-9">
              <h3 className="mb-6 text-h3 text-white">How we work</h3>
              <ul>
                {[
                  "We start with business priorities, then align architecture and delivery to those priorities.",
                  "We design for resilience, observability, and security from the first decision.",
                  "We ship reliable systems, not slide decks.",
                  "We transfer capability to your teams so performance continues long after launch.",
                ].map((item) => (
                  <li
                    key={item}
                    className="border-t border-white/15 py-4 text-small leading-relaxed text-white/80 last:border-b"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className={`reveal reveal-up d${(i % 4) + 1} bg-white p-6 md:p-8`}
              >
                <CountUpStat target={s.value} suffix={s.suffix} />
                <div className="mt-2 text-small text-slate-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <p className="eyebrow reveal mb-4 text-sage-deep">What we stand for</p>
          <h2 className="reveal mb-10 text-h2 text-foreground">Our values</h2>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
            {values.map((v, i) => (
              <div
                key={i}
                className={`reveal reveal-up d${(i % 2) + 1} group bg-white p-8 transition-colors hover:bg-paper-2 md:p-10`}
              >
                <span className="mb-4 inline-flex font-mono text-[0.6875rem] tracking-[0.1em] text-slate-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2.5 text-h4 text-foreground">{v.title}</h3>
                <p className="text-small leading-relaxed text-slate">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
            <div className="reveal">
              <p className="eyebrow mb-4 text-sage-deep">Credentials</p>
              <h2 className="mb-5 text-h2 text-foreground">
                The people on your engagement are named before you sign.
              </h2>
              <p className="text-base leading-relaxed text-slate">
                We will tell you who is doing the work, what they hold, and what
                they have done before. Certifications are a floor, not a
                finish — but in security they are the floor clients are right to
                insist on.
              </p>
            </div>

            <dl className="reveal d1">
              {credentials.map((c) => (
                <div
                  key={c.k}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-4 last:border-b"
                >
                  <dt className="font-mono text-small tracking-[0.04em] text-foreground">
                    {c.k}
                  </dt>
                  <dd className="text-small text-slate">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-14">
          <p className="eyebrow reveal mb-4 text-sage-deep">Where we work</p>
          <h2 className="reveal mb-10 max-w-[26ch] text-h2 text-foreground">
            Three markets, one delivery standard.
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {locations.map((loc, i) => (
              <div
                key={loc.city}
                className={`reveal reveal-up d${i + 1} block border border-border p-7`}
              >
                <span className="mb-4 inline-flex font-mono text-[0.6875rem] tracking-[0.1em] text-slate-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-1 text-h4 text-foreground">{loc.city}</h3>
                <p className="mb-3 text-meta text-sage-deep">{loc.role}</p>
                <p className="text-small leading-relaxed text-slate">{loc.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default About;
