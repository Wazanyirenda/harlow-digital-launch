import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

/**
 * The closing moment before the footer: one centred statement on its own
 * slab, with a single action. Everything that used to compete for attention
 * here — the placeholder tile, the second button, the bulleted panel — is
 * gone, because the job of this block is to be unmissable, not informative.
 */
const CTABanner = () => (
  <section className="shell">
    <div className="block block-sage relative isolate mx-auto mt-3 max-w-[var(--container)]">
    <div
      aria-hidden
      className="arch-watermark left-1/2 top-1/2 h-[28rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.04]"
    />

    <div className="relative z-10 px-8 py-16 md:px-12 md:py-24">
      <div className="reveal mx-auto max-w-[46rem] text-center">
        <p className="eyebrow mb-6 justify-center text-ink/80">Start the conversation</p>

        <h2 className="mb-7 text-display text-ink">
          Tell us about the problem you cannot afford to get wrong.
        </h2>

        <p className="mx-auto mb-10 max-w-[40rem] text-lead leading-relaxed text-white/75">
          A free 30-minute call with an engineer, not a salesperson. You leave
          with a clear read on your risks and a written summary of what to do
          next — at no cost, and with no obligation to proceed.
        </p>

        <Link to="/contact" className="btn btn-primary btn-lg">
          Book your free call
          <ArrowRight size={16} weight="bold" />
        </Link>
      </div>
    </div>
    </div>
  </section>
);

export default CTABanner;
