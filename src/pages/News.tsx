import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const newsItems = [
  { date: "March 2026", tag: "Company", title: "Harlow Digital launches full managed IT services for Lusaka corporates", desc: "New service tier provides 24/7 monitoring, helpdesk, and proactive infrastructure management." },
  { date: "February 2026", tag: "Cybersecurity", title: "New cybersecurity audit package now available for SMEs from K25,000", desc: "Affordable, comprehensive security assessments designed specifically for small and medium businesses." },
  { date: "January 2026", tag: "Partnerships", title: "Harlow Digital partners with institutions to accelerate digital adoption", desc: "Strategic partnerships aim to bring enterprise-grade technology to more Zambian organizations." },
  { date: "December 2025", tag: "Case Study", title: "How a Lusaka clinic went fully digital in under 90 days", desc: "A complete digital transformation — from paper records to a fully integrated EHR system." },
  { date: "November 2025", tag: "AI", title: "Building an AI-powered reporting tool for a mining company", desc: "Custom analytics dashboard delivers real-time operational insights across 3 mine sites." },
  { date: "October 2025", tag: "Education", title: "Transforming how a Zambian university manages 12,000 students", desc: "New student management system replaces legacy tools and cuts admin time by 60%." },
];

const News = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">News</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Latest from Harlow Digital
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            Announcements, case studies, and updates from across our organization.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="space-y-0">
          {newsItems.map((item, i) => (
            <article
              key={i}
              className={`reveal d${(i % 3) + 1} group cursor-pointer border-t border-border py-8 hover:bg-navy-2/50 transition-colors px-4 -mx-4`}
            >
              <div className="flex items-start gap-4 mb-2">
                <span className="text-cyan text-[12px] font-medium tracking-wider uppercase">{item.tag}</span>
                <span className="text-slate-2 text-[12px]">{item.date}</span>
              </div>
              <h3 className="font-head text-[22px] font-bold text-foreground mb-2 group-hover:text-cyan transition-colors">
                {item.title}
              </h3>
              <p className="text-slate text-[15px] max-w-[700px]">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;
