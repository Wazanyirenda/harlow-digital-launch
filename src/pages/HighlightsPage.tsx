import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { listHighlightPosts } from "@/lib/cms-api";

const HighlightsPage = () => {
  useScrollReveal();
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["highlights"],
    queryFn: listHighlightPosts,
  });

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <Link
              key={item.id}
              to={`/highlights/${item.slug}`}
              className={`reveal d${(i % 3) + 1} group block border border-border p-6 hover:border-cyan/30 transition-colors bg-navy-2/30`}
            >
              <span className="text-cyan text-[11px] font-semibold tracking-wider uppercase">
                {item.category}
              </span>
              <h2 className="font-head text-xl font-bold text-foreground mt-3 mb-3 group-hover:text-cyan transition-colors leading-snug">
                {item.title}
              </h2>
              <p className="text-slate text-[14px] leading-relaxed line-clamp-3">{item.description}</p>
              <span className="inline-block mt-4 text-cyan text-[13px] font-semibold">Read more →</span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HighlightsPage;
