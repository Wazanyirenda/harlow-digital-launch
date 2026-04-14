import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star, CheckCircle, Lightbulb, TrendUp } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 10, label: "Clients served", suffix: "+" },
  { value: 20, label: "Projects delivered", suffix: "+" },
  { value: 5, label: "Team members", suffix: "+" },
  { value: 5, label: "Years of excellence", suffix: "" },
];

const values = [
  { title: "Excellence", desc: "We hold ourselves to the highest standard in every line of code and every client interaction.", Icon: Star },
  { title: "Integrity", desc: "We are transparent, honest, and always act in the best interest of our clients.", Icon: CheckCircle },
  { title: "Innovation", desc: "We embrace new technologies and creative problem-solving to deliver results that matter.", Icon: Lightbulb },
  { title: "Impact", desc: "We measure our success by the real-world outcomes we create for the organizations we serve.", Icon: TrendUp },
];

const CountUpStat = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const statRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = statRef.current;
    if (!node) return;

    const animate = () => {
      const duration = 2200;
      const start = performance.now();

      const tick = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={statRef} className="font-head text-[38px] md:text-[44px] font-extrabold text-cyan leading-none">
      {count}
      {suffix}
    </div>
  );
};

const About = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">About us</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Building technology that moves organizations forward
          </h1>
          <p className="text-slate text-[18px] max-w-[600px] leading-relaxed">
            Harlow Digital is a technology consultancy headquartered in Lusaka, Zambia. We design, build, secure, and modernize digital systems for organizations operating in complex, fast-changing environments.
          </p>
          <p className="text-slate text-[17px] max-w-[760px] leading-relaxed mt-5">
            Our work spans public institutions, private enterprises, and growing teams that need dependable technology foundations. From cybersecurity and cloud operations to enterprise systems and digital platforms, we focus on practical outcomes: stronger operations, lower risk, and clearer visibility for decision makers.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-14">
          <div className="reveal reveal-left">
            <h2 className="font-head text-[28px] font-bold text-foreground mb-4">What we are building</h2>
            <p className="text-slate text-[15px] leading-relaxed mb-4">
              We believe technology should remove friction, not create it. That means building systems that teams can operate confidently, not solutions that look good for a launch and become difficult to manage six months later.
            </p>
            <p className="text-slate text-[15px] leading-relaxed">
              Our approach combines technical depth with business context. We work closely with leadership and delivery teams to map real constraints, prioritize high-impact improvements, and execute with discipline.
            </p>
          </div>
          <div className="reveal reveal-right border border-border rounded-lg bg-white/[0.02] p-7 md:p-8">
            <h3 className="font-head text-[18px] font-bold text-foreground mb-4">How we work</h3>
            <ul className="space-y-3 text-slate text-[14px] leading-relaxed">
              <li>We start with business priorities, then align architecture and delivery to those priorities.</li>
              <li>We build with security and reliability from day one, not as an afterthought.</li>
              <li>We favor clear, maintainable systems over unnecessary complexity.</li>
              <li>We transfer knowledge to your internal teams so progress continues after delivery.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`reveal reveal-up d${(i % 4) + 1} relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-6 md:p-7`}
            >
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-cyan/80 to-blue/30" />
              <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan text-[12px] font-semibold">
                {i + 1}
              </div>
              <CountUpStat target={s.value} suffix={s.suffix} />
              <div className="mt-2 text-slate text-[14px]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values — hairline grid with icons */}
      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <h2 className="font-head text-[28px] font-bold text-foreground mb-2 reveal">Our values</h2>
        <div className="w-10 h-[3px] bg-cyan mb-10 reveal reveal-left" />
        <div className="grid md:grid-cols-2 gap-px bg-white/[0.07]">
          {values.map((v, i) => (
            <div
              key={i}
              className={`reveal reveal-up d${(i % 2) + 1} bg-[hsl(var(--navy))] hover:bg-white/5 transition-colors p-10 group`}
            >
              <div className="flex items-start gap-3 mb-3">
                <v.Icon size={20} weight="duotone" className="text-cyan shrink-0 mt-0.5" />
                <h3 className="font-head text-[14px] font-bold uppercase tracking-wider text-foreground">{v.title}</h3>
              </div>
              <p className="text-slate/70 text-[14px] leading-relaxed pl-8">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default About;
