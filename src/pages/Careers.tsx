import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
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
    <div className="min-h-screen">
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
        <h2 className="font-head text-2xl font-bold text-foreground mb-8">Open positions</h2>
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && roles.length === 0 && (
          <p className="text-slate">No open roles right now. If you are exceptional and want to build high-impact systems, send a speculative application to{" "}
            <a href="mailto:careers@harlowdigital.com" className="text-cyan hover:underline">careers@harlowdigital.com</a>.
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
                  <h3 className="font-head text-h4 font-semibold text-foreground group-hover:text-cyan transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-slate text-[14px] mt-1">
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

      <CTABanner />
      <Footer />
    </div>
  );
};

export default Careers;
