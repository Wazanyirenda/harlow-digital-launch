import { ArrowRight } from "lucide-react";

const CTABanner = () => (
  <div className="reveal bg-navy-2 border-b border-border px-6 md:px-[60px] py-20 flex flex-col md:flex-row items-center justify-between gap-[60px] relative overflow-hidden">
    {/* Radial glow */}
    <div
      className="absolute -top-[100px] right-[100px] w-[400px] h-[400px] pointer-events-none"
      style={{ background: "radial-gradient(circle, rgba(27,79,216,0.15) 0%, transparent 70%)" }}
    />

    <div className="relative z-10">
      <h2 className="font-head text-[clamp(24px,3vw,40px)] font-extrabold tracking-tight text-foreground mb-3">
        Ready to transform your organization?
      </h2>
      <p className="text-base font-light text-slate max-w-[460px] leading-relaxed">
        We work with businesses, institutions, and governments across Zambia and Sub-Saharan Africa. Start with a free 30-minute discovery call — no jargon, no pressure, just a clear conversation about what is possible.
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-foreground bg-blue px-7 py-3.5 rounded-sm cursor-pointer hover:bg-blue-2 hover:-translate-y-px transition-all group"
      >
        Book your free call
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </a>
    </div>

    <div className="w-full md:w-[320px] md:min-w-[240px] h-[200px] rounded-sm overflow-hidden flex-shrink-0 relative">
      <div
        className="w-full h-full flex items-center justify-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, hsl(224 78% 47%), hsl(220 45% 7%))" }}
      >
        <div
          className="absolute -top-[60px] -right-[60px] w-[200px] h-[200px] rounded-full"
          style={{ border: "40px solid rgba(0,194,255,0.15)" }}
        />
        <div
          className="absolute -bottom-[20px] -left-[20px] w-[120px] h-[120px] rounded-full"
          style={{ border: "30px solid rgba(255,255,255,0.06)" }}
        />
        <div className="font-head text-[13px] font-extrabold text-foreground/40 tracking-[0.1em] uppercase text-center z-10">
          Harlow Digital<br />Technology<br />Consultancy
        </div>
      </div>
    </div>
  </div>
);

export default CTABanner;
