import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Buildings, Bank, Heart, BookOpen, GlobeHemisphereWest, Factory } from "@phosphor-icons/react";
import type React from "react";

const partnerGroups: {
  title: string;
  items: string[];
  icon: React.ComponentType<{ size?: number; weight?: string; className?: string }>;
}[] = [
  {
    title: "Telecommunications",
    items: ["Airtel Zambia", "MTN Zambia", "Zamtel", "Liquid Intelligent Technologies"],
    icon: GlobeHemisphereWest,
  },
  {
    title: "Financial Services",
    items: ["Zanaco", "Absa", "Stanbic Bank", "NATSAVE"],
    icon: Bank,
  },
  {
    title: "Public Sector",
    items: ["Smart Zambia", "Ministry of Health", "Ministry of Education", "ZRA"],
    icon: Buildings,
  },
  {
    title: "Industry & Enterprise",
    items: ["ZESCO", "Lafarge Zambia", "Trade Kings", "First Quantum Minerals"],
    icon: Factory,
  },
  {
    title: "Healthcare & Development",
    items: ["CIDRZ", "UNICEF Zambia", "World Vision", "University Teaching Hospital"],
    icon: Heart,
  },
  {
    title: "Education",
    items: ["University of Zambia (UNZA)", "Copperbelt University", "Mulungushi University", "NIPA"],
    icon: BookOpen,
  },
];

const Partners = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Partners</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[760px] mb-6">
            Building with trusted institutions across Zambia
          </h1>
          <p className="text-slate text-[18px] max-w-[700px] leading-relaxed">
            We collaborate with private companies, public institutions, and development organizations to deliver secure, practical, and scalable digital outcomes.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/[0.07]">
          {partnerGroups.map((group, i) => (
            <div
              key={group.title}
              className={`reveal reveal-up d${(i % 3) + 1} bg-[hsl(var(--navy))] hover:bg-white/5 transition-colors p-10`}
            >
              <div className="flex items-start gap-3 mb-4">
                <group.icon size={20} weight="duotone" className="text-cyan shrink-0 mt-0.5" />
                <h3 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground">{group.title}</h3>
              </div>
              <ul className="space-y-2 pl-8">
                {group.items.map((item) => (
                  <li key={item} className="text-slate/70 text-[14px] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partners;
