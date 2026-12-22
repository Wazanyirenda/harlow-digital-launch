import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, EnvelopeSimple } from "@phosphor-icons/react";

const standards = [
  {
    label: "WCAG 2.1 AA",
    desc: "We aim to meet or exceed Level AA of the Web Content Accessibility Guidelines 2.1, the internationally recognised standard for web accessibility.",
  },
  {
    label: "Semantic HTML",
    desc: "Our pages are built with semantic markup so that screen readers and assistive technologies can parse content correctly.",
  },
  {
    label: "Keyboard navigation",
    desc: "All interactive elements — links, buttons, and form fields — are fully operable using a keyboard alone.",
  },
  {
    label: "Colour contrast",
    desc: "We maintain a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text across our colour palette.",
  },
  {
    label: "Responsive layout",
    desc: "Content reflows gracefully at all viewport sizes, including when text is resized up to 200% in the browser.",
  },
  {
    label: "Alternative text",
    desc: "All meaningful images include descriptive alt text. Decorative images are marked so that screen readers skip them.",
  },
];

const sections = [
  {
    title: "Conformance status",
    body: `Harlow Digital is partially conformant with WCAG 2.1 Level AA. "Partially conformant" means that some parts of the content do not fully conform to the accessibility standard. We are actively working to address these gaps.\n\nThis website was last reviewed for accessibility on 8 April 2026.`,
  },
  {
    title: "Known limitations",
    body: `We are aware of the following areas that are still being improved:\n\n• Some older PDF documents may not be fully accessible. We are working through these and will replace them with accessible versions.\n• Some third-party embedded content (such as maps or video players) may not fully conform to WCAG 2.1 AA. We are liaising with those providers.\n• Complex data visualisations may have limited text equivalents — we are adding improved descriptions progressively.`,
  },
  {
    title: "Technical approach",
    body: `Our website is built with React and rendered as standard HTML. We use semantic elements (nav, main, aside, article, section) throughout. Focus management is handled correctly when navigating between pages. We test with a range of assistive technologies, including NVDA, VoiceOver, and keyboard-only navigation.`,
  },
  {
    title: "Formal complaints",
    body: `If you are not satisfied with our response to your accessibility feedback, you may wish to contact the relevant regulatory authority in your jurisdiction. In Zambia, you may escalate to the Zambia Information and Communications Technology Authority (ZICTA).`,
  },
];

const Accessibility = () => (
  <div className="min-h-screen">
      <Seo
        title="Accessibility Statement"
        description="Harlow Digital's commitment to an accessible website, the standards we work to, and how to report a barrier."
        path="/accessibility"
      />
    <SiteHeader />

    {/* Hero */}
    <section className="pt-24 pb-12 md:pt-32 md:pb-16 container-site border-b border-border">
      <p className="text-cyan text-[12px] font-semibold tracking-[0.16em] uppercase mb-3">Legal</p>
      <h1 className="font-head text-[38px] md:text-[52px] font-extrabold leading-[1.08] text-foreground max-w-[640px] mb-4">
        Accessibility Statement
      </h1>
      <p className="text-slate text-[15px] max-w-[560px] leading-relaxed">
        Harlow Digital is committed to ensuring our website is accessible to everyone, regardless of ability or technology used to browse.
      </p>
      <p className="text-slate-2 text-[12px] mt-6">Last reviewed: 8 April 2026</p>
    </section>

    <div className="max-w-[800px] mx-auto container-site section-y-sm md:py-20 space-y-14">

      {/* Standards grid */}
      <div>
        <h2 className="font-head text-[17px] font-bold text-foreground mb-6">
          Our accessibility commitments
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {standards.map((s) => (
            <div key={s.label} className="surface p-5 flex gap-4">
              <CheckCircle
                size={18}
                weight="duotone"
                className="text-cyan shrink-0 mt-0.5"
              />
              <div>
                <p className="font-head font-semibold text-[13.5px] text-foreground mb-1">{s.label}</p>
                <p className="text-slate text-[12.5px] leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Written sections */}
      {sections.map((s) => (
        <div key={s.title}>
          <h2 className="font-head text-[17px] font-bold text-foreground mb-4">{s.title}</h2>
          <div className="space-y-3">
            {s.body.split("\n\n").map((para, i) => (
              <p key={i} className="text-slate text-[14px] leading-[1.8]">{para}</p>
            ))}
          </div>
        </div>
      ))}

      {/* Feedback CTA */}
      <div className="border border-cyan/20 bg-cyan/5 rounded-xl p-7 flex flex-col sm:flex-row gap-6 items-start">
        <div className="w-10 h-10 rounded-full bg-cyan/15 flex items-center justify-center shrink-0">
          <EnvelopeSimple size={18} weight="duotone" className="text-cyan" />
        </div>
        <div>
          <h2 className="font-head font-bold text-[15px] text-foreground mb-1">
            Found an accessibility issue?
          </h2>
          <p className="text-slate text-[13px] leading-relaxed mb-4">
            We welcome feedback. If you experience any barriers on our site — whether related to content, navigation,
            or design — please let us know and we will do our best to resolve it promptly.
          </p>
          <div className="flex flex-wrap gap-3 text-[13px]">
            <a
              href="mailto:wazama02@gmail.com?subject=Accessibility%20feedback"
              className="btn btn-primary"
            >
              <EnvelopeSimple size={14} />
              Email us
            </a>
            <div className="inline-flex items-center gap-2 text-slate-2 text-[12px]">
              <Clock size={13} />
              We aim to respond within 5 business days
            </div>
          </div>
        </div>
      </div>

      {/* Bottom links */}
      <div className="pt-2 border-t border-border flex flex-wrap gap-6 text-[13px]">
        <Link to="/privacy-policy" className="text-cyan hover:underline">Privacy Policy</Link>
        <Link to="/cookie-policy" className="text-cyan hover:underline">Cookie Policy</Link>
        <a href="mailto:wazama02@gmail.com" className="text-cyan hover:underline">Contact us</a>
      </div>
    </div>

    <Footer />
  </div>
);

export default Accessibility;
