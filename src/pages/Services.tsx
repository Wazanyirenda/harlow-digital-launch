import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight, Globe, Shield, Server, Cloud, Brain, Wrench } from "lucide-react";

const services = [
  { icon: Globe, name: "Web & App Development", desc: "Custom websites, web applications, and mobile apps built for performance, scale, and security." },
  { icon: Shield, name: "Cybersecurity", desc: "Penetration testing, vulnerability assessments, security audits, and 24/7 threat monitoring." },
  { icon: Wrench, name: "Managed IT Services", desc: "Full IT outsourcing — helpdesk, infrastructure management, and proactive system monitoring." },
  { icon: Cloud, name: "Cloud & Infrastructure", desc: "Cloud migration, architecture design, and managed hosting on AWS, Azure, and Google Cloud." },
  { icon: Brain, name: "AI & Data Analytics", desc: "Business intelligence dashboards, predictive analytics, and custom AI model development." },
  { icon: Server, name: "Enterprise Systems", desc: "ERP implementation, CRM integration, and custom enterprise software solutions." },
];

const Services = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Services</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            From strategy to execution
          </h1>
          <p className="text-slate text-[18px] max-w-[560px] leading-relaxed">
            Our services cover every stage of the digital lifecycle — so you can focus on running your business while we handle the technology.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`reveal d${(i % 3) + 1} group cursor-pointer border border-border rounded p-8 hover:-translate-y-1 transition-all duration-300 bg-navy-2`}
            >
              <svc.icon size={32} className="text-cyan mb-5" />
              <h3 className="font-head text-[20px] font-bold text-foreground mb-3 group-hover:text-cyan transition-colors">
                {svc.name}
              </h3>
              <p className="text-slate text-[14px] leading-relaxed mb-4">{svc.desc}</p>
              <span className="inline-flex items-center gap-2 text-cyan text-[14px] group-hover:gap-3 transition-all">
                Learn more <ArrowRight size={14} />
              </span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
