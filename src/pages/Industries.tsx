import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { industries } from "@/data/industries-data";

const Industries = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Industries</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Deep expertise across every sector
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            We deliver tailored digital solutions to the industries that power Zambia's economy and shape the future of Sub-Saharan Africa and the UAE.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07]">
          {industries.map((ind, i) => (
            <Link
              key={i}
              to={`/industries/${ind.slug}`}
              className={`reveal reveal-up d${(i % 3) + 1} bg-[hsl(var(--navy))] hover:bg-white/5 transition-colors p-10 group block`}
            >
              <div className="flex items-start gap-3 mb-3">
                <ind.icon size={20} weight="duotone" className="text-cyan shrink-0 mt-0.5" />
                <h3 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground group-hover:text-cyan transition-colors">
                  {ind.name}
                </h3>
              </div>
              <p className="text-slate/70 text-[14px] leading-relaxed pl-8 mb-4">{ind.shortDesc}</p>
              <span className="pl-8 inline-flex items-center gap-1.5 text-cyan text-[13px] font-semibold group-hover:gap-2.5 transition-all">
                Explore <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;
