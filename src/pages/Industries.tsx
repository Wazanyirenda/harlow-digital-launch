import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSection, { SpecList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getContentIcon } from "@/lib/content-icons";
import { listIndustriesCms } from "@/lib/cms-api";
import { industries as staticIndustries } from "@/data/industries-data";

const Industries = () => {
  useScrollReveal();
  const { data: cmsIndustries = [] } = useQuery({
    queryKey: ["industries"],
    queryFn: listIndustriesCms,
  });

  /* Static catalogue as the fallback, so the page always has content. */
  const industries =
    cmsIndustries.length > 0
      ? cmsIndustries.map((x) => ({
          key: x.id,
          slug: x.slug,
          name: x.name,
          shortDesc: x.short_desc,
          cover: x.cover_image_url,
          Icon: getContentIcon(x.icon_key),
        }))
      : staticIndustries.map((x) => ({
          key: x.slug,
          slug: x.slug,
          name: x.name,
          shortDesc: x.shortDesc,
          cover: undefined as string | undefined,
          Icon: x.icon,
        }));

  return (
    <div className="min-h-screen bg-paper">
      <Seo
        title="Cybersecurity for Banking, Government and Mining"
        description="Sector-specific cybersecurity and technology consulting for financial services, government, mining, healthcare, education and retail across Zambia and Sub-Saharan Africa. We bring the regulatory context with us."
        path="/industries"
      />
      <SiteHeader />

      <PageHero
        eyebrow="Industries"
        title="Deep expertise across every sector"
        description="We deliver tailored digital solutions to the industries that power Zambia's economy and shape the future of Sub-Saharan Africa and the UAE."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Link
              key={ind.key}
              to={`/industries/${ind.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} surface surface-interactive group flex flex-col p-7 md:p-8`}
            >
              {ind.cover && (
                <div className="thumb mb-6 aspect-[16/9]">
                  <img src={ind.cover} alt={ind.name} loading="lazy" />
                </div>
              )}

              <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-navy-2 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <ind.Icon size={24} weight="duotone" />
              </span>

              <h3 className="mb-3 font-head text-h4 font-semibold text-foreground transition-colors group-hover:text-brand">
                {ind.name}
              </h3>

              <p className="mb-6 flex-1 text-small leading-relaxed text-slate-2">
                {ind.shortDesc}
              </p>

              <span className="link-arrow mt-auto text-meta">
                Explore <ArrowRight size={14} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
        </div>
      </section>

      <PageSection
        eyebrow="Why sector matters"
        title="The same system carries different consequences in different sectors."
        lead="An hour of downtime is an inconvenience in one industry and a regulatory event in another. We bring the context with us so you are not paying us to learn it."
        split
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              t: "Regulation differs",
              b: "A bank answers to the Bank of Zambia; a hospital answers to patient-confidentiality rules; a government body answers to procurement and records law. The controls that satisfy one will not satisfy another.",
            },
            {
              t: "Downtime costs differ",
              b: "A retail outage costs a day of trading. A mining control-system outage can stop production and create a safety exposure. We size the resilience work to the actual consequence.",
            },
            {
              t: "Data sensitivity differs",
              b: "Card data, health records, citizen identity and assay results each carry their own handling rules, retention periods and breach-notification duties.",
            },
            {
              t: "Legacy differs",
              b: "Some sectors run modern cloud estates. Others run systems that predate the people operating them. We work with what is there rather than assuming a clean slate.",
            },
          ].map((x, i) => (
            <div key={x.t} className={`reveal reveal-up d${(i % 4) + 1} block border border-border p-6 md:p-7`}>
              <h3 className="mb-2 text-h4 text-foreground">{x.t}</h3>
              <p className="text-small leading-relaxed text-slate">{x.b}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Regulatory context"
        title="What each sector has to answer to."
        lead="Indicative, not exhaustive — your own obligations depend on your licences, your markets and the data you hold. We confirm them during scoping."
        tone="ink"
      >
        <SpecList
          tone="ink"
          items={[
            { k: "Financial services", v: "Bank of Zambia directives, PCI DSS, AML/KYC, Data Protection Act" },
            { k: "Healthcare", v: "Patient confidentiality, Data Protection Act, medical device software rules" },
            { k: "Government", v: "Public procurement rules, records retention, citizen data residency" },
            { k: "Mining & resources", v: "Mine safety regulation, environmental reporting, OT/ICS safety standards" },
            { k: "Education", v: "Student record protection, safeguarding, Data Protection Act" },
            { k: "Retail & commerce", v: "PCI DSS, consumer protection, cross-border payment rules" },
          ]}
        />
      </PageSection>

      <PageSection
        eyebrow="How engagements usually start"
        title="Three patterns we see most often."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              t: "A regulator asked a question",
              b: "An audit, a licence renewal or a supervisory review has surfaced a gap. The work is a control-mapped assessment and a remediation plan with dates attached.",
              who: "Most common in financial services and government",
            },
            {
              t: "Something already happened",
              b: "A breach, a near miss, or an outage nobody can explain. The work starts with containment and forensics, then moves to the controls that would have caught it.",
              who: "Most common in retail and healthcare",
            },
            {
              t: "A change is coming",
              b: "A migration, a new platform or a merger. The work is architecture and threat modelling before the build, which is materially cheaper than fixing it afterwards.",
              who: "Most common in mining and education",
            },
          ].map((x, i) => (
            <div key={x.t} className={`reveal reveal-up d${i + 1} block flex flex-col border border-border p-7`}>
              <span className="mb-4 inline-flex font-mono text-[0.6875rem] tracking-[0.1em] text-slate-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2.5 text-h4 text-foreground">{x.t}</h3>
              <p className="mb-5 flex-1 text-small leading-relaxed text-slate">{x.b}</p>
              <p className="border-t border-border pt-4 text-meta text-sage-deep">{x.who}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <CTABanner />

      <Footer />
    </div>
  );
};

export default Industries;
