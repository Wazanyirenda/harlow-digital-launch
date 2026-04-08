import { Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react";

const TopBar = () => (
  <div className="bg-navy-2 border-b border-border px-6 md:px-[60px] py-2 flex justify-end gap-5 text-[12px] text-slate">
    <a
      href="#"
      className="flex items-center gap-1.5 hover:text-foreground transition-colors"
    >
      <Phone size={12} weight="regular" />
      Book a Call
    </a>
    <a
      href="mailto:hello@harlowdigital.com"
      className="flex items-center gap-1.5 hover:text-foreground transition-colors"
    >
      <EnvelopeSimple size={12} weight="regular" />
      hello@harlowdigital.com
    </a>
    <span className="hidden sm:flex items-center gap-1.5 text-slate/70">
      <MapPin size={12} weight="regular" />
      Lusaka, Zambia
    </span>
  </div>
);

export default TopBar;
