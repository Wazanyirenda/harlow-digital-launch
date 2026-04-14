import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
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

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Careers</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[720px] mb-6">
            Work on problems that shape how organizations operate
          </h1>
          <p className="text-slate text-[18px] max-w-[600px] leading-relaxed">
            We are building a team of engineers, security specialists, and operators who want to do the most meaningful work of their careers.
          </p>
          <p className="text-slate text-[16px] max-w-[760px] leading-relaxed mt-5">
            At Harlow Digital, you will ship systems that carry real consequence: platforms that serve citizens, security controls that protect institutions, and infrastructure that keeps organizations running. We value clear thinking, technical depth, urgency, and ownership.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[900px] mx-auto pb-24">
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
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-8 group hover:bg-navy-2/40 -mx-4 px-4 transition-colors"
              >
                <div>
                  <h3 className="font-head text-lg font-bold text-foreground group-hover:text-cyan transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-slate text-[14px] mt-1">
                    {job.department}
                    {job.location ? ` · ${job.location}` : ""}
                    {job.employment_type ? ` · ${job.employment_type}` : ""}
                  </p>
                </div>
                <span className="text-cyan text-[13px] font-semibold shrink-0">View role →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default Careers;
