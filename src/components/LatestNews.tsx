import { ArrowRight } from "lucide-react";

const newsItems = [
  {
    cat: "Digital Transformation",
    date: "Apr 2025",
    title: "Harlow Digital launches full managed IT services for Lusaka corporates",
    desc: "Organizations can now outsource their entire technology operation to a single trusted partner under one monthly retainer.",
  },
  {
    cat: "Cybersecurity",
    date: "Mar 2025",
    title: "New cybersecurity audit package now available for SMEs from K25,000",
    desc: "A full vulnerability assessment, penetration test, and remediation report — designed to be accessible for growing businesses.",
  },
  {
    cat: "Partnership",
    date: "Feb 2025",
    title: "Harlow Digital partners with institutions to accelerate digital adoption",
    desc: "A new programme offering discounted digital transformation roadmaps for schools, clinics, and government bodies across Zambia.",
  },
];

const LatestNews = () => (
  <section id="news" className="px-6 md:px-[60px] py-20 border-b border-border grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
    <div>
      <h2 className="reveal font-head text-[clamp(22px,3vw,34px)] font-extrabold tracking-tight text-foreground mb-8">
        Latest news
      </h2>
      <div className="flex flex-col">
        {newsItems.map((item, i) => (
          <div
            key={i}
            className={`reveal ${i > 0 ? `d${i}` : ""} py-6 border-b border-border ${i === 0 ? "border-t" : ""} cursor-pointer hover:pl-1.5 transition-all`}
          >
            <div className="flex gap-3 items-center mb-2">
              <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-cyan">{item.cat}</span>
              <span className="text-[11px] text-slate-2">{item.date}</span>
            </div>
            <h4 className="font-head text-base font-bold text-foreground leading-snug tracking-tight mb-1.5">
              {item.title}
            </h4>
            <p className="text-[13px] font-light text-slate leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
      <a className="reveal inline-flex items-center gap-1.5 mt-7 text-[13px] font-semibold text-cyan cursor-pointer hover:gap-2.5 transition-all group">
        See all news
        <ArrowRight size={14} className="text-cyan" />
      </a>
    </div>

    <div className="reveal d1">
      <div className="h-[300px] rounded-sm overflow-hidden mb-5 relative">
        <div className="bg-gradient-to-br from-navy-3 to-blue w-full h-full flex items-center justify-center text-5xl">
          🏢
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <span className="block text-[10px] font-semibold tracking-[0.12em] uppercase text-cyan mb-1.5">
            Case Study
          </span>
          <h3 className="font-head text-xl font-extrabold text-foreground tracking-tight leading-tight">
            How a Lusaka clinic went fully digital in under 90 days
          </h3>
        </div>
      </div>
      <p className="text-sm text-slate font-light leading-[1.7]">
        From paper-based patient records to a fully integrated digital system — Harlow Digital managed the entire transition including staff training and ongoing managed support.
      </p>
      <a className="inline-flex items-center gap-1.5 mt-4 text-[13px] font-semibold text-cyan cursor-pointer hover:gap-2.5 transition-all">
        Read the full story
        <ArrowRight size={14} className="text-cyan" />
      </a>
    </div>
  </section>
);

export default LatestNews;
