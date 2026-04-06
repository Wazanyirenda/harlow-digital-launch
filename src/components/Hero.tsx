import { ArrowRight, Pause } from "lucide-react";

const Hero = () => (
  <section className="relative h-[92vh] min-h-[600px] overflow-hidden">
    {/* Background layers */}
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse 70% 70% at 60% 30%, rgba(10,22,60,0.85) 0%, transparent 70%),
          radial-gradient(ellipse 50% 50% at 20% 80%, rgba(27,79,216,0.2) 0%, transparent 60%),
          linear-gradient(180deg, #020710 0%, #060d1a 40%, #0a1628 100%)
        `,
      }}
    />
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          radial-gradient(circle 1px at 15% 20%, rgba(255,255,255,0.6) 0%, transparent 1px),
          radial-gradient(circle 1px at 72% 15%, rgba(255,255,255,0.5) 0%, transparent 1px),
          radial-gradient(circle 1.5px at 45% 35%, rgba(255,255,255,0.4) 0%, transparent 1.5px),
          radial-gradient(circle 1px at 88% 40%, rgba(255,255,255,0.3) 0%, transparent 1px),
          radial-gradient(circle 1px at 30% 60%, rgba(255,255,255,0.4) 0%, transparent 1px),
          radial-gradient(circle 1px at 60% 70%, rgba(255,255,255,0.3) 0%, transparent 1px),
          radial-gradient(circle 1px at 80% 75%, rgba(255,255,255,0.5) 0%, transparent 1px),
          radial-gradient(circle 1.5px at 10% 80%, rgba(255,255,255,0.3) 0%, transparent 1.5px),
          radial-gradient(circle 1px at 50% 10%, rgba(255,255,255,0.6) 0%, transparent 1px),
          radial-gradient(circle 1px at 93% 60%, rgba(255,255,255,0.4) 0%, transparent 1px),
          radial-gradient(ellipse 60% 80% at 65% 40%, rgba(15,32,64,0.7) 0%, transparent 70%)
        `,
      }}
    />
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse 40% 40% at 65% 35%, rgba(27,79,216,0.25) 0%, transparent 60%),
          radial-gradient(ellipse 20% 20% at 75% 25%, rgba(80,40,120,0.3) 0%, transparent 50%)
        `,
      }}
    />

    {/* Hero card */}
    <div className="absolute bottom-[10%] left-6 md:left-[60px] max-w-[560px]">
      <div
        className="rounded-sm animate-slide-up"
        style={{
          background: "rgba(27,79,216,0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.1)",
          padding: "48px 52px 52px",
        }}
      >
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-foreground/60 mb-[18px]">
          Technology Consultancy · Zambia & Africa
        </p>
        <h1 className="font-head text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.05] tracking-tight text-foreground mb-4">
          Every day without a website, your competitor wins a client that should be yours.
        </h1>
        <p className="text-base font-light text-foreground/75 leading-relaxed mb-7">
          Harlow Digital helps businesses and institutions build, secure, and modernize their digital operations across Zambia and Sub-Saharan Africa.
        </p>
        <a
          href="#highlights"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-transparent border border-foreground/40 px-[22px] py-[10px] rounded-sm cursor-pointer hover:border-foreground hover:bg-foreground/[0.08] transition-all group"
        >
          Explore our work
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>

    {/* Pause button */}
    <div className="absolute bottom-[10%] right-6 md:right-[60px] w-[52px] h-[52px] border-[1.5px] border-foreground/40 rounded-full flex items-center justify-center cursor-pointer hover:border-foreground hover:bg-foreground/[0.06] transition-all">
      <Pause size={14} className="text-foreground" />
    </div>
  </section>
);

export default Hero;
