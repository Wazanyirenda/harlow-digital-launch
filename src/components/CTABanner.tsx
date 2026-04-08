import { ArrowRight } from "@phosphor-icons/react";

const CTABanner = () => (
  <div className="reveal bg-navy-2 border-b border-border px-6 md:px-[60px] py-20 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
    {/* Radial glow */}
    <div
      className="absolute -top-[100px] right-[80px] w-[420px] h-[420px] pointer-events-none"
      style={{ background: "radial-gradient(circle, rgba(27,79,216,0.12) 0%, transparent 70%)" }}
    />

    <div className="relative z-10 max-w-[520px]">
      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-cyan mb-3">
        Start the conversation
      </p>
      <h2 className="font-head text-[clamp(22px,2.8vw,38px)] font-extrabold tracking-tight text-foreground mb-3">
        Ready to transform your organization?
      </h2>
      <p className="text-[15px] font-light text-slate leading-relaxed">
        We work with businesses, institutions, and governments across Zambia, Sub-Saharan Africa, and the UAE. Start with a free 30-minute discovery call — no jargon, no pressure, just a clear conversation about what is possible.
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-2 mt-6 text-[13px] font-semibold text-foreground bg-blue px-7 py-3.5 rounded-sm cursor-pointer hover:bg-blue-2 hover:-translate-y-px transition-all group"
      >
        Book your free call
        <ArrowRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
      </a>
    </div>

    <div className="w-full md:w-[300px] md:min-w-[220px] h-[200px] rounded-sm overflow-hidden flex-shrink-0 relative">
      <div
        className="w-full h-full flex items-center justify-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, hsl(224 78% 47% / 0.9), hsl(220 45% 7%))" }}
      >
        <div
          className="absolute -top-[60px] -right-[60px] w-[200px] h-[200px] rounded-full"
          style={{ border: "40px solid rgba(0,194,255,0.12)" }}
        />
        <div
          className="absolute -bottom-[20px] -left-[20px] w-[120px] h-[120px] rounded-full"
          style={{ border: "28px solid rgba(255,255,255,0.05)" }}
        />
        <div className="relative z-10 text-center">
          <div className="font-head text-[11px] font-extrabold text-foreground/50 tracking-[0.14em] uppercase leading-relaxed">
            Harlow Digital<br />Technology<br />Consultancy
          </div>
          <div className="w-8 h-px bg-cyan/30 mx-auto mt-3" />
        </div>
      </div>
    </div>
  </div>
);

export default CTABanner;
