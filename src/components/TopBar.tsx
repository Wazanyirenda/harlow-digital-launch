import { Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react";

const TopBar = () => (
  <div className="bg-navy-2 border-b border-border px-3 sm:px-4 md:px-[60px] py-2 flex flex-wrap items-center justify-end gap-x-3 gap-y-1.5 sm:gap-x-5 text-[11px] sm:text-[12px] text-slate min-w-0">
    <a
      href="tel:+260764442745"
      className="flex items-center gap-1.5 hover:text-foreground transition-colors shrink-0"
    >
      <Phone size={12} weight="regular" className="shrink-0" />
      <span className="sm:hidden">Call</span>
      <span className="hidden sm:inline">+260764442745</span>
    </a>
    <a
      href="mailto:hello@harlowdigital.com"
      className="flex items-center gap-1.5 hover:text-foreground transition-colors min-w-0 max-w-full sm:max-w-none"
    >
      <EnvelopeSimple size={12} weight="regular" className="shrink-0" />
      <span className="truncate sm:whitespace-normal">hello@harlowdigital.com</span>
    </a>
    <span className="hidden sm:inline-flex items-center gap-1.5 text-slate/70 shrink-0">
      <MapPin size={12} weight="regular" />
      Lusaka, Zambia
    </span>
  </div>
);

export default TopBar;
