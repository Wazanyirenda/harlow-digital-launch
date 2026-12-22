import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageSection, { SpecList, StepList } from "@/components/PageSection";
import CTABanner from "@/components/CTABanner";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { listCareers } from "@/lib/cms-api";

const Careers = () => {
  useScrollReveal();
  const { data: roles = [], isLoading } = useQuery({
    queryKey: ["careers"],
    queryFn: listCareers,
  });

  return (
    <div className="min-h-screen bg-paper">
      <Seo
        title="Cybersecurity Jobs in Lusaka, Zambia"
        description="Join a cybersecurity consultancy in Lusaka. Penetration testing, detection engineering and cloud security roles, with salary bands stated up front and certification costs covered."
        path="/careers"
      />
      <SiteHeader />

      <PageHero
        eyebrow="Careers"
        title="Build technology that carries real consequence"
        description="We are building a team of engineers, security specialists, and operators who choose hard problems and high standards."
      >
        <p className="text-slate text-[16px] max-w-[760px] leading-relaxed mt-5">
            At Harlow Digital, you will ship systems that matter: platforms that serve citizens, controls that protect institutions, and infrastructure that keeps mission-critical operations running. We value clear thinking, technical depth, urgency, and ownership.
          </p>
      </PageHero>

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        <p className="eyebrow reveal mb-4 flex w-fit text-sage-deep">Open roles</p>
        <h2 className="reveal mb-8 text-h2 text-foreground">Open positions</h2>
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && roles.length === 0 && (
          <p className="max-w-[52ch] text-base leading-relaxed text-slate">No open roles right now. If you are exceptional and want to build high-impact systems, send a speculative application to{" "}
            <a href="mailto:wazama02@gmail.com" className="text-foreground underline underline-offset-4 hover:text-sage-deep">wazama02@gmail.com</a>.
          </p>
        )}
        <ul className="space-y-0 border-t border-border">
          {roles.map((job, i) => (
            <li key={job.id} className={`reveal d${(i % 3) + 1} border-b border-border`}>
              <Link
                to={`/careers/${job.slug}`}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-8 group hover:bg-navy-2 -mx-4 px-4 transition-colors"
              >
                <div>
                  <h3 className="text-h4 text-foreground">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-small text-slate-2">
                    {job.department}
                    {job.location ? ` · ${job.location}` : ""}
                    {job.employment_type ? ` · ${job.employment_type}` : ""}
                  </p>
                </div>
                <span className="link-arrow shrink-0 text-meta">View role →</span>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <PageSection
        eyebrow="Life here"
        title="Small team, real consequence, no theatre."
        lead="We are deliberately small. That means less process to hide behind and more of your work reaching production."
        split
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              t: "You own what you ship",
              b: "No throwing work over a wall. The person who builds a thing supports it, and the person who finds a problem sees it through to the fix.",
            },
            {
              t: "Named on the engagement",
              b: "Clients know who is doing their work. Your name is on the report. That is uncomfortable at first and it is the point.",
            },
            {
              t: "Depth over breadth",
              b: "We would rather you know one domain properly than five superficially. Time is set aside for that, not squeezed into evenings.",
            },
            {
              t: "Written, not assumed",
              b: "Decisions get recorded with their reasoning. It makes handover possible and it makes us honest about why we chose things.",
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
        eyebrow="What we look for"
        title="Evidence over credentials."
        tone="ink"
      >
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-5 text-h4 text-white">Matters to us</h3>
            <SpecList
              tone="ink"
              items={[
                { k: "Demonstrable work", v: "Something you built, broke or fixed" },
                { k: "Clear writing", v: "You can explain a finding to a non-engineer" },
                { k: "Judgement", v: "You know which risks are worth raising" },
                { k: "Ownership", v: "You finish things without being chased" },
              ]}
            />
          </div>
          <div>
            <h3 className="mb-5 text-h4 text-white">Matters less</h3>
            <SpecList
              tone="ink"
              items={[
                { k: "Where you studied", v: "We read the work, not the institution" },
                { k: "Years of experience", v: "A range, not a hard filter" },
                { k: "Certifications", v: "Useful, never a substitute for evidence" },
                { k: "Living in Lusaka", v: "Remote works for most roles" },
              ]}
            />
          </div>
        </div>
      </PageSection>

      <PageSection
        eyebrow="Hiring process"
        title="Four steps, about three weeks."
        lead="You will know where you stand after each one. We reply to everybody who applies, including when the answer is no."
        split
      >
        <StepList
          steps={[
            {
              title: "Application",
              body: "A CV and a short note on something you have built or broken. No cover letter formalities, and no take-home before we have spoken.",
            },
            {
              title: "Conversation",
              body: "Forty-five minutes with someone who does the job you are applying for. Mostly about your work, and your questions about ours.",
            },
            {
              title: "Practical",
              body: "A scoped exercise close to real work, timeboxed to a few hours and paid. We review it together rather than marking it in private.",
            },
            {
              title: "Offer",
              body: "Salary band stated up front, written within two business days. We do not use exploding offers or pressure you to decide on a call.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        eyebrow="Practicalities"
        title="The terms, stated plainly."
      >
        <SpecList
          items={[
            { k: "Location", v: "Lusaka, with remote and hybrid for most roles" },
            { k: "Hours", v: "Core overlap 09:00–15:00 CAT, flexible around it" },
            { k: "Leave", v: "Statutory plus additional days, actually taken" },
            { k: "Learning budget", v: "Annual allowance for training and certification" },
            { k: "Certification", v: "Exam fees covered, study time during work hours" },
            { k: "Equipment", v: "Machine of your choice within a budget" },
            { k: "On-call", v: "Compensated, rostered, and never a surprise" },
            { k: "Salary", v: "Band stated in the first conversation" },
          ]}
        />
      </PageSection>

      <PageSection
        eyebrow="Graduate programme"
        title="A route in if you have not done this before."
        lead="We take a small number of graduates each year into a structured twelve-month programme — paid, with a named mentor and rotation across security, cloud and delivery. Applications open once a year; speculative notes are welcome in between."
      >
        <a href="mailto:wazama02@gmail.com" className="btn btn-primary">
          Email the team
        </a>
      </PageSection>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default Careers;
