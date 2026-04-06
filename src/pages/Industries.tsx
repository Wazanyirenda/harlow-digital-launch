import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

const industries = [
  { name: "Financial Services", desc: "Digital banking, payment systems, regulatory compliance, and fraud detection for banks, fintechs, and insurance firms." },
  { name: "Mining & Resources", desc: "Operational analytics, safety systems, and AI-powered reporting for mining companies across the Copperbelt and beyond." },
  { name: "Healthcare", desc: "Electronic health records, telemedicine platforms, and data systems that improve patient outcomes." },
  { name: "Education", desc: "Student management systems, e-learning platforms, and digital infrastructure for schools and universities." },
  { name: "Government & Public Sector", desc: "Citizen service portals, data management, and secure digital systems for government institutions." },
  { name: "Retail & Commerce", desc: "E-commerce platforms, inventory systems, and omnichannel solutions for retailers scaling across Zambia." },
];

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
            We deliver tailored digital solutions to the industries that power Zambia's economy and shape Sub-Saharan Africa's future.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="grid md:grid-cols-2 gap-6">
          {industries.map((ind, i) => (
            <div
              key={i}
              className={`reveal d${(i % 3) + 1} group cursor-pointer border border-border rounded p-8 hover:-translate-y-1 transition-all duration-300 bg-navy-2`}
            >
              <h3 className="font-head text-[22px] font-bold text-foreground mb-3 group-hover:text-cyan transition-colors">
                {ind.name}
              </h3>
              <p className="text-slate text-[15px] leading-relaxed mb-4">{ind.desc}</p>
              <span className="inline-flex items-center gap-2 text-cyan text-[14px] group-hover:gap-3 transition-all">
                Explore <ArrowRight size={14} />
              </span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;
