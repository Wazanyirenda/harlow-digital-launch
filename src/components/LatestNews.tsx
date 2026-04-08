import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Buildings } from "@phosphor-icons/react";
import { listNewsPosts } from "@/lib/cms-api";
import { format } from "date-fns";

const LatestNews = () => {
  const { data: items = [] } = useQuery({
    queryKey: ["news", "latest"],
    queryFn: () => listNewsPosts(3),
  });

  if (items.length === 0) return null;

  const featured = items[0];

  return (
    <section id="news" className="px-6 md:px-[60px] py-20 border-b border-border grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
      <div>
        <h2 className="reveal font-head text-[clamp(20px,2.8vw,32px)] font-extrabold tracking-tight text-foreground mb-8">
          Latest news
        </h2>
        <div className="flex flex-col">
          {items.map((item, i) => (
            <Link
              key={item.id}
              to={`/news/${item.slug}`}
              className={`reveal reveal-up ${i > 0 ? `d${i}` : ""} py-6 border-b border-border ${i === 0 ? "border-t" : ""} group hover:pl-2 transition-all duration-200`}
            >
              <div className="flex gap-3 items-center mb-2">
                <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-cyan">
                  {item.category ?? "News"}
                </span>
                <span className="w-px h-3 bg-border" />
                <span className="text-[11px] text-slate-2">
                  {item.published_at ? format(new Date(item.published_at), "MMM yyyy") : ""}
                </span>
              </div>
              <h4 className="font-head text-[15px] font-bold text-foreground leading-snug tracking-tight mb-1.5 group-hover:text-cyan transition-colors">
                {item.title}
              </h4>
              <p className="text-[13px] font-light text-slate leading-relaxed line-clamp-2">
                {item.excerpt ?? `${item.body.slice(0, 120)}…`}
              </p>
            </Link>
          ))}
        </div>
        <Link
          to="/news"
          className="reveal inline-flex items-center gap-1.5 mt-7 text-[13px] font-semibold text-cyan hover:gap-2.5 transition-all group"
        >
          See all news
          <ArrowRight size={13} weight="bold" className="text-cyan group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="reveal reveal-right d1">
        {featured && (
          <>
            <div className="h-[300px] rounded-sm overflow-hidden mb-5 relative">
              {featured.cover_image_url ? (
                <img
                  src={featured.cover_image_url}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="bg-gradient-to-br from-navy-3 to-blue w-full h-full flex items-center justify-center">
                  <Buildings size={64} weight="duotone" className="text-cyan/60" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <span className="block text-[10px] font-semibold tracking-[0.12em] uppercase text-cyan mb-1.5">
                  {featured.category ?? "Featured"}
                </span>
                <h3 className="font-head text-[19px] font-extrabold text-foreground tracking-tight leading-snug">
                  {featured.title}
                </h3>
              </div>
            </div>
            <p className="text-[13px] text-slate font-light leading-[1.7]">
              {featured.excerpt ?? featured.body.slice(0, 200)}
            </p>
            <Link
              to={`/news/${featured.slug}`}
              className="inline-flex items-center gap-1.5 mt-4 text-[13px] font-semibold text-cyan hover:gap-2.5 transition-all group"
            >
              Read the full story
              <ArrowRight size={13} weight="bold" className="text-cyan group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </>
        )}
      </div>
    </section>
  );
};

export default LatestNews;
