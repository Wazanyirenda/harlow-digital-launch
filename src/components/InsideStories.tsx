import { createElement } from "react";
import { Lightning, Lock, ChartBar } from "@phosphor-icons/react";

const stories = [
  {
    gradient: "from-[#2e0a0a] to-[#8b2020]",
    tag: "Digital Transformation",
    title: "Transforming how a Zambian university manages 12,000 students",
    desc: "We digitized admissions, records, and fee management — reducing administrative overhead by 60% in the first semester.",
    Icon: Lightning,
    iconColor: "text-amber-300",
    large: true,
  },
  {
    gradient: "from-[#1a1000] to-[#8b6020]",
    tag: "Cybersecurity",
    title: "Preventing a data breach before it happened",
    desc: "Our security audit identified 14 critical vulnerabilities in a financial firm's infrastructure before any damage occurred.",
    Icon: Lock,
    iconColor: "text-orange-300",
  },
  {
    gradient: "from-[#1a0a2e] to-[#4a1b6d]",
    tag: "AI & Automation",
    title: "Building an AI-powered reporting tool for a mining company",
    desc: "What took 3 days of manual work each month now runs automatically in under 4 minutes with a custom AI dashboard.",
    Icon: ChartBar,
    iconColor: "text-violet-300",
  },
];

const InsideStories = () => (
  <section id="stories" className="px-6 md:px-[60px] py-20 border-b border-border">
    <h2 className="reveal font-head text-[clamp(20px,2.8vw,32px)] font-extrabold tracking-tight text-foreground mb-10">
      Inside stories
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Large featured story — slides in from left */}
      <div className="reveal reveal-left cursor-pointer group">
        <div className="h-[280px] overflow-hidden rounded-sm">
          <div
            className={`bg-gradient-to-br ${stories[0].gradient} w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.04]`}
          >
            {createElement(stories[0].Icon, {
              size: 64,
              weight: "duotone",
              className: `${stories[0].iconColor} opacity-75`,
            })}
          </div>
        </div>
        <span className="block text-[10px] font-semibold tracking-[0.12em] uppercase text-cyan mt-4 mb-1.5">
          {stories[0].tag}
        </span>
        <h4 className="font-head text-[17px] font-bold text-foreground leading-snug tracking-tight mb-1.5 group-hover:text-cyan/90 transition-colors">
          {stories[0].title}
        </h4>
        <p className="text-[13px] font-light text-slate leading-relaxed">{stories[0].desc}</p>
      </div>

      {/* Side stories — slide in from right, staggered */}
      <div className="flex flex-col gap-6">
        {stories.slice(1).map((s, i) => (
          <div key={i} className={`reveal reveal-right d${i + 1} cursor-pointer group`}>
            <div className="h-[178px] overflow-hidden rounded-sm">
              <div
                className={`bg-gradient-to-br ${s.gradient} w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.04]`}
              >
                {createElement(s.Icon, {
                  size: 48,
                  weight: "duotone",
                  className: `${s.iconColor} opacity-75`,
                })}
              </div>
            </div>
            <span className="block text-[10px] font-semibold tracking-[0.12em] uppercase text-cyan mt-3 mb-1.5">
              {s.tag}
            </span>
            <h4 className="font-head text-[15px] font-bold text-foreground leading-snug tracking-tight mb-1 group-hover:text-cyan/90 transition-colors">
              {s.title}
            </h4>
            <p className="text-[13px] font-light text-slate leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default InsideStories;
