const cards = [
  {
    gradient: "from-navy-3 to-blue",
    tag: "Web Development",
    title: "Why every Zambian business needs a website that actually works",
    desc: "Having a website and having a website that converts customers are two completely different things. Here is what the difference looks like.",
    icon: "🌐",
  },
  {
    gradient: "from-[#1a0a2e] to-[#4a1b6d]",
    tag: "Cybersecurity",
    title: "The cybersecurity threat most businesses are completely unprepared for",
    desc: "80% of cyberattacks target small and medium businesses. Most never recover. Here is how to make sure you are not one of them.",
    icon: "🔐",
  },
  {
    gradient: "from-[#0a2010] to-[#1a6d3a]",
    tag: "AI & Automation",
    title: "How AI is changing what it means to run a competitive business in Africa",
    desc: "The organizations that move first on AI will not just work faster — they will operate in a completely different league from those that wait.",
    icon: "🤖",
  },
];

const Highlights = () => (
  <section id="highlights" className="px-6 md:px-[60px] py-20 border-b border-border">
    <h2 className="reveal font-head text-[clamp(22px,3vw,34px)] font-extrabold tracking-tight text-foreground mb-8">
      Highlights
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`reveal ${i > 0 ? `d${i}` : ""} flex flex-col cursor-pointer transition-transform duration-300 hover:-translate-y-1 group`}
        >
          <div className="h-60 overflow-hidden rounded-sm relative">
            <div
              className={`bg-gradient-to-br ${card.gradient} w-full h-full flex items-center justify-center text-5xl transition-transform duration-500 group-hover:scale-[1.04]`}
            >
              {card.icon}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="inline-block text-[10px] font-semibold tracking-[0.1em] uppercase text-cyan mt-4 mb-2">
            {card.tag}
          </span>
          <h3 className="font-head text-lg font-bold text-foreground leading-tight tracking-tight mb-2">
            {card.title}
          </h3>
          <p className="text-sm font-light text-slate leading-relaxed">{card.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Highlights;
