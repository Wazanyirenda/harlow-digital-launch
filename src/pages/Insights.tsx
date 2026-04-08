import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";

const topics = [
  { tag: "Digital Strategy", title: "Why every Zambian business needs a website that actually works", desc: "A deep-dive into the cost of being offline in 2026 — and how to fix it fast." },
  { tag: "Cybersecurity", title: "The cybersecurity threat most businesses are completely unprepared for", desc: "Ransomware attacks in Sub-Saharan Africa rose 300% last year. Here's what you need to know." },
  { tag: "Artificial Intelligence", title: "How AI is changing what it means to run a competitive business in Africa", desc: "From automated reporting to predictive analytics — AI is no longer optional." },
  { tag: "Cloud", title: "Moving to the cloud: a practical guide for Zambian enterprises", desc: "Everything you need to plan, budget, and execute a cloud migration." },
  { tag: "Data Analytics", title: "Turning raw data into strategic advantage", desc: "How leading organizations are using data to outperform their competitors." },
  { tag: "Digital Transformation", title: "The 5 pillars of a successful digital transformation", desc: "Lessons from organizations that got it right — and those that didn't." },
];

const Insights = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Insights</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Ideas that shape the future of business
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            Explore our latest thought leadership, research, and expert perspectives on the issues driving digital change across Africa.
          </p>
        </div>
      </section>

      {/* Topics grid — fade-up staggered */}
      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((t, i) => (
            <article
              key={i}
              className={`reveal reveal-up d${(i % 3) + 1} group cursor-pointer`}
            >
              <div className="h-[200px] bg-gradient-to-br from-navy-2 to-navy-3 rounded mb-5 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue/20 to-cyan/10 group-hover:scale-[1.04] transition-transform duration-500" />
              </div>
              <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">{t.tag}</span>
              <h3 className="font-head text-[20px] font-bold text-foreground mt-2 mb-2 group-hover:text-cyan transition-colors">
                {t.title}
              </h3>
              <p className="text-slate text-[14px] leading-relaxed mb-3">{t.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cyan group-hover:gap-2.5 transition-all">
                Read more <ArrowRight size={13} weight="bold" />
              </span>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Insights;
