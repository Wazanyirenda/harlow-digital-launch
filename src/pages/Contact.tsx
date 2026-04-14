import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react";

const Contact = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — slides in from left */}
          <div className="reveal reveal-left">
            <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">Contact us</p>
            <h1 className="font-head text-[40px] md:text-[48px] font-extrabold leading-[1.1] text-foreground mb-6">
              Bring us the problem you cannot afford to get wrong
            </h1>
            <p className="text-slate text-[17px] leading-relaxed mb-10">
              Whether you need an IT audit, stronger cybersecurity posture, or a resilient execution roadmap, we will help you define the next decisive move.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <EnvelopeSimple size={20} weight="duotone" className="text-cyan mt-1 shrink-0" />
                <div>
                  <div className="text-foreground font-medium text-[15px]">Email</div>
                  <a href="mailto:hello@harlowdigital.com" className="text-slate text-[14px] hover:text-cyan transition-colors">hello@harlowdigital.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={20} weight="duotone" className="text-cyan mt-1 shrink-0" />
                <div>
                  <div className="text-foreground font-medium text-[15px]">Office</div>
                  <p className="text-slate text-[14px]">Lusaka, Zambia</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={20} weight="duotone" className="text-cyan mt-1 shrink-0" />
                <div>
                  <div className="text-foreground font-medium text-[15px]">Phone</div>
                  <a href="tel:+260764442745" className="text-slate text-[14px] hover:text-cyan transition-colors">
                    +260764442745
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right — slides in from right */}
          <div className="reveal reveal-right">
            <form className="space-y-6 bg-navy-2 border border-border rounded p-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[13px] text-slate mb-2">Full name</label>
                <input type="text" className="w-full bg-navy border border-border rounded px-4 py-3 text-foreground text-[15px] focus:outline-none focus:border-cyan transition-colors" />
              </div>
              <div>
                <label className="block text-[13px] text-slate mb-2">Email address</label>
                <input type="email" className="w-full bg-navy border border-border rounded px-4 py-3 text-foreground text-[15px] focus:outline-none focus:border-cyan transition-colors" />
              </div>
              <div>
                <label className="block text-[13px] text-slate mb-2">Company</label>
                <input type="text" className="w-full bg-navy border border-border rounded px-4 py-3 text-foreground text-[15px] focus:outline-none focus:border-cyan transition-colors" />
              </div>
              <div>
                <label className="block text-[13px] text-slate mb-2">Message</label>
                <textarea rows={4} className="w-full bg-navy border border-border rounded px-4 py-3 text-foreground text-[15px] focus:outline-none focus:border-cyan transition-colors resize-none" />
              </div>
              <button type="submit" className="w-full text-[14px] font-medium text-foreground bg-blue px-6 py-3 rounded-sm hover:bg-blue-2 transition-colors">
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
