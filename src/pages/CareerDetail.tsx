import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import { getCareerBySlug } from "@/lib/cms-api";

const CareerDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: job, isLoading } = useQuery({
    queryKey: ["career", slug],
    queryFn: () => getCareerBySlug(slug!),
    enabled: Boolean(slug),
  });

  if (!slug) return null;

  return (
    <div className="min-h-screen">
      <Seo title="Open role" description="An open role at Harlow Digital, a cybersecurity consultancy in Lusaka, Zambia." path="/404" />
      <SiteHeader />

      <article className="px-6 md:px-[60px] max-w-[800px] mx-auto py-16 md:py-24">
        <Link to="/careers" className="text-cyan text-[13px] font-medium hover:underline mb-8 inline-block">
          ← Back to careers
        </Link>

        {isLoading && <p className="text-slate">Loading…</p>}

        {!isLoading && !job && (
          <div>
            <h1 className="font-head text-2xl font-bold text-foreground mb-4">Role not found</h1>
            <Link to="/careers" className="text-cyan hover:underline">View all roles</Link>
          </div>
        )}

        {job && (
          <>
            <p className="text-slate text-[14px] mb-4">
              {job.department}
              {job.location ? ` · ${job.location}` : ""}
              {job.employment_type ? ` · ${job.employment_type}` : ""}
            </p>
            <h1 className="font-head text-[clamp(28px,4vw,40px)] font-extrabold leading-tight text-foreground mb-10">
              {job.title}
            </h1>
            <div className="max-w-none mb-12">
              {job.body.split("\n\n").map((para, i) => (
                <p key={i} className="text-slate text-[15px] leading-[1.8] mb-5">
                  {para}
                </p>
              ))}
            </div>
            <a
              href={`mailto:wazama02@gmail.com?subject=Application: ${encodeURIComponent(job.title)}`}
              className="btn btn-primary"
            >
              Apply by email
            </a>
          </>
        )}
      </article>

      <Footer />
    </div>
  );
};

export default CareerDetail;
