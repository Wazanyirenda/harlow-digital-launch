import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import EmptyState from "@/components/EmptyState";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { isSupabaseConfigured, listHighlightPosts } from "@/lib/cms-api";

const HighlightsPage = () => {
  useScrollReveal();
  const cmsConfigured = isSupabaseConfigured();
  const { data: items = [], isLoading, isError } = useQuery({
    queryKey: ["highlights"],
    queryFn: listHighlightPosts,
  });

  return (
    <div className="min-h-screen">
      <Seo
        title="Highlights"
        description="Short notes on the cybersecurity and digital engineering work Harlow Digital is doing across Zambia, Sub-Saharan Africa and the UAE."
        path="/highlights"
      />
      <SiteHeader />

      <PageHero
        eyebrow="Highlights"
        title="Ideas that shape how we work"
        description="Long-form perspectives on web, security, AI, and digital transformation."
      />

      <section className="shell">
        <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal surface p-6 mb-6">
            <p className="text-foreground font-medium mb-1">CMS not connected</p>
            <p className="text-slate text-[14px]">
              Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to load highlights on this page.
            </p>
          </div>
        )}
        {!isLoading && cmsConfigured && isError && (
          <p className="text-rose-300 text-[14px] mb-6">Unable to load highlights from Supabase right now.</p>
        )}
        {!isLoading && cmsConfigured && !isError && items.length === 0 && (
          <EmptyState title="No highlights published yet." body="Short notes on the work we are doing and what we are learning will appear here." />
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
              <Link
                key={item.id}
                to={`/highlights/${item.slug}`}
                className={`reveal d${(i % 3) + 1} group surface surface-interactive block overflow-hidden`}
              >
                <div className="aspect-[16/9] overflow-hidden bg-navy-2">
                  {item.cover_image_url ? (
                    <img
                      src={item.cover_image_url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[140px] bg-navy-3 flex items-center justify-center px-4">
                      <span className="text-center text-[13px] font-medium text-slate-2 line-clamp-2">{item.title}</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <span className="text-cyan text-[11px] font-semibold tracking-wider uppercase">
                    {item.category}
                  </span>
                  <h2 className="font-head text-xl font-bold text-foreground mt-3 mb-3 group-hover:text-cyan transition-colors leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-small leading-relaxed text-slate-2 line-clamp-3">{item.description}</p>
                  <span className="link-arrow mt-5 text-meta">Read more →</span>
                </div>
              </Link>
          ))}
        </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HighlightsPage;
