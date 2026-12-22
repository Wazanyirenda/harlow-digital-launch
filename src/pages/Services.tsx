import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSection, { SpecList, StepList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";
import SecurityFaq from "@/components/SecurityFaq";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { listServices } from "@/lib/cms-api";
import { getContentIcon } from "@/lib/content-icons";
import { services as staticServices } from "@/data/services-data";

const Services = () => {
  useScrollReveal();
  const { data: cmsServices = [] } = useQuery({
    queryKey: ["services"],
    queryFn: listServices,
  });

  /* Fall back to the catalogue shipped with the app so the page is never
     blank when the CMS has nothing in it yet. */
  const services =
    cmsServices.length > 0
      ? cmsServices.map((s) => ({
          key: s.id,
          slug: s.slug,
          name: s.name,
          shortDesc: s.short_desc,
          cover: s.cover_image_url,
          Icon: getContentIcon(s.icon_key),
        }))
      : staticServices.map((s) => ({
          key: s.slug,
          slug: s.slug,
          name: s.name,
          shortDesc: s.shortDesc,
          cover: s.image as string | undefined,
          Icon: s.icon,
        }));

  return (
    <div className="min-h-screen bg-paper">
      <Seo
        title="Cybersecurity Services in Zambia"
        description="Penetration testing, managed detection and response, incident response and ISO 27001 compliance readiness. Fixed-scope projects and retainers for banks, government and enterprises in Zambia and Sub-Saharan Africa."
        path="/services"
      />
      <SiteHeader />

      <PageHero
        eyebrow="Services"
        title="Capability built for real-world pressure"
        description="We deliver focused services across cybersecurity, platforms, cloud, and enterprise operations - engineered for reliability, speed, and measurable business impact."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => (
            <Link
              key={svc.key}
              to={`/services/${svc.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} group block`}
            >
              <div className="mb-5 aspect-[4/3] overflow-hidden rounded-md bg-navy-3">
                {svc.cover ? (
                  <img
                    src={svc.cover}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-brand/40">
                    <svc.Icon size={40} weight="light" />
                  </div>
                )}
              </div>

              <div className="flex items-baseline gap-3">
                <span className="mono text-[0.6875rem] text-slate-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-head text-h4 font-medium text-foreground transition-colors group-hover:text-brand">
                  {svc.name}
                </h3>
              </div>
              <p className="mt-2 pl-8 text-small leading-relaxed text-slate-2">
                {svc.shortDesc}
              </p>
              <span className="link-arrow mt-4 pl-8 text-meta">
                Learn more <ArrowRight size={14} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
        </div>
      </section>

      <PageSection
        eyebrow="Engagement models"
        title="Three ways to work with us."
        lead="Most clients start with a fixed-scope project and move to a retainer once they know how we work. We will tell you which one fits before you ask."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              name: "Fixed-scope project",
              best: "A defined piece of work with a clear finish line",
              detail:
                "An assessment, a migration, a build. We scope it, price it, and deliver against it. You know the cost before we start, and scope changes are quoted separately rather than absorbed silently.",
              specs: [
                { k: "Typical length", v: "2 weeks – 6 months" },
                { k: "Billing", v: "Fixed fee, milestone-based" },
                { k: "Best for", v: "Audits, builds, migrations" },
              ],
            },
            {
              name: "Retainer",
              best: "Ongoing capability you can call on",
              detail:
                "A standing allocation of engineering time each month, with an agreed response time for incidents. Unused hours roll over one month. You get the same named people rather than whoever is free.",
              specs: [
                { k: "Minimum term", v: "3 months" },
                { k: "Billing", v: "Monthly, fixed" },
                { k: "Best for", v: "Managed detection, IR, ops" },
              ],
            },
            {
              name: "Embedded team",
              best: "Capacity inside your own delivery",
              detail:
                "Our engineers join your team, work to your process, and attend your stand-ups. We transfer what we know as we go, so the capability stays with you when the engagement ends.",
              specs: [
                { k: "Minimum term", v: "3 months" },
                { k: "Billing", v: "Per engineer, monthly" },
                { k: "Best for", v: "Scaling delivery capacity" },
              ],
            },
          ].map((m, i) => (
            <div
              key={m.name}
              className={`reveal reveal-up d${i + 1} block flex flex-col border border-border p-7`}
            >
              <h3 className="mb-1.5 text-h3 text-foreground">{m.name}</h3>
              <p className="mb-4 text-meta text-sage-deep">{m.best}</p>
              <p className="mb-6 flex-1 text-small leading-relaxed text-slate">
                {m.detail}
              </p>
              <SpecList items={m.specs} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="How we scope"
        title="You will know the price before we start."
        lead="No discovery phase billed as a project in its own right, and no estimate that doubles once work begins."
        split
      >
        <StepList
          steps={[
            {
              title: "Scoping call",
              body: "Thirty minutes with an engineer, not a salesperson. We establish what you have, what worries you, and what a good outcome looks like.",
            },
            {
              title: "Written proposal",
              body: "Within three business days: the scope, what is explicitly out of scope, the deliverables, the timeline and a fixed price.",
            },
            {
              title: "Rules of engagement",
              body: "For any testing work, a signed document naming in-scope targets, the testing window, excluded techniques, and a contact on both sides who can halt the work.",
            },
            {
              title: "Delivery and handover",
              body: "Short cycles against a working system, a readout session with your team, and a retest of fixes within 90 days at no extra cost.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        eyebrow="What you receive"
        title="Deliverables, not impressions."
        tone="ink"
      >
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-5 text-h4 text-white">Every engagement</h3>
            <SpecList
              tone="ink"
              items={[
                { k: "Executive summary", v: "Written for a board, not an engineer" },
                { k: "Technical report", v: "Evidence and reproduction steps per finding" },
                { k: "Remediation plan", v: "Prioritised by real risk, not CVSS alone" },
                { k: "Readout session", v: "Live walkthrough with your team" },
                { k: "Raw artefacts", v: "Scan output, logs, scripts on request" },
              ]}
            />
          </div>
          <div>
            <h3 className="mb-5 text-h4 text-white">How we handle your data</h3>
            <SpecList
              tone="ink"
              items={[
                { k: "Storage", v: "Encrypted, access limited to your engagement" },
                { k: "Retention", v: "Destroyed on a schedule you set" },
                { k: "Residency", v: "We work to your jurisdiction requirements" },
                { k: "NDA", v: "We sign yours; ours is available if you prefer" },
                { k: "Subcontracting", v: "None without your written agreement" },
              ]}
            />
          </div>
        </div>
      </PageSection>

      <PageSection
        eyebrow="Standards we work to"
        title="Methodologies, not improvisation."
        lead="Assessments follow published methodology so results are comparable between engagements and legible to your auditors."
      >
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {[
            { n: "OWASP ASVS", d: "Application security verification" },
            { n: "OWASP Top 10", d: "Web and API risk baseline" },
            { n: "PTES", d: "Penetration testing execution standard" },
            { n: "NIST CSF 2.0", d: "Programme-level assessment" },
            { n: "CIS Benchmarks", d: "Host and cloud hardening" },
            { n: "MITRE ATT&CK", d: "Detection coverage mapping" },
          ].map((x, i) => (
            <div key={x.n} className={`reveal reveal-up d${(i % 3) + 1} bg-white p-6`}>
              <p className="mb-1 text-h4 text-foreground">{x.n}</p>
              <p className="text-meta text-slate-2">{x.d}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <SecurityFaq />
      <CTABanner />

      <Footer />
    </div>
  );
};

export default Services;
