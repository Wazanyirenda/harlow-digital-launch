import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { isSupabaseConfigured, listHighlightPosts } from "@/lib/cms-api";

const FALLBACK_THUMBNAILS = [
  "https://images.pexels.com/photos/28136812/pexels-photo-28136812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  "https://images.pexels.com/photos/14990059/pexels-photo-14990059.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  "https://images.pexels.com/photos/3612931/pexels-photo-3612931.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
];

const HighlightsPage = () => {
  useScrollReveal();
  const cmsConfigured = isSupabaseConfigured();
  const { data: items = [], isLoading, isError } = useQuery({
    queryKey: ["highlights"],
    queryFn: listHighlightPosts,
  });

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Highlights</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Ideas that shape how we work
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            Long-form perspectives on web, security, AI, and digital transformation.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        {isLoading && <p className="text-slate">Loading…</p>}
        {!isLoading && !cmsConfigured && (
          <div className="reveal bg-navy-2/40 border border-border rounded p-6 mb-6">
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
          <p className="text-slate text-[14px] mb-6">No highlights published yet.</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => {
            const thumb =
              item.cover_image_url ??
              FALLBACK_THUMBNAILS[i % FALLBACK_THUMBNAILS.length];
            return (
              <Link
                key={item.id}
                to={`/highlights/${item.slug}`}
                className={`reveal d${(i % 3) + 1} group block border border-border hover:border-cyan/30 transition-colors bg-navy-2/30 overflow-hidden`}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={thumb}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <span className="text-cyan text-[11px] font-semibold tracking-wider uppercase">
                    {item.category}
                  </span>
                  <h2 className="font-head text-xl font-bold text-foreground mt-3 mb-3 group-hover:text-cyan transition-colors leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-slate text-[14px] leading-relaxed line-clamp-3">{item.description}</p>
                  <span className="inline-block mt-4 text-cyan text-[13px] font-semibold">Read more →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HighlightsPage;
