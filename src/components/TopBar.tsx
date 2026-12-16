import { Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react";

const TopBar = () => (
  <div className="border-b border-border bg-navy-2">
    <div className="flex min-w-0 flex-wrap items-center justify-end gap-x-5 gap-y-1 px-[var(--gutter)] py-2 text-[0.6875rem] text-slate-2 sm:text-meta">
      <a
        href="tel:+260764442745"
        className="flex shrink-0 items-center gap-1.5 transition-colors hover:text-foreground"
      >
        <Phone size={13} weight="regular" className="shrink-0 text-slate-2" />
        <span className="sm:hidden">Call</span>
        <span className="hidden sm:inline">+260 764 442 745</span>
      </a>

      <span aria-hidden className="hidden h-3 w-px bg-border sm:block" />

      <a
        href="mailto:hello@harlowdigital.com"
        className="flex min-w-0 max-w-full items-center gap-1.5 transition-colors hover:text-foreground sm:max-w-none"
      >
        <EnvelopeSimple size={13} weight="regular" className="shrink-0 text-slate-2" />
        <span className="truncate sm:whitespace-normal">hello@harlowdigital.com</span>
      </a>

      <span aria-hidden className="hidden h-3 w-px bg-border sm:block" />

      <span className="hidden shrink-0 items-center gap-1.5 text-slate-2 sm:inline-flex">
        <MapPin size={13} weight="regular" className="text-slate-2" />
        Lusaka, Zambia
      </span>
    </div>
  </div>
);

export default TopBar;
