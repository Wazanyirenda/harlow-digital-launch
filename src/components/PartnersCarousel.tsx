const partners = [
  "Zamtel",
  "Airtel Zambia",
  "MTN Zambia",
  "Zanaco",
  "Absa",
  "Stanbic Bank",
  "ZESCO",
  "Lafarge",
  "UNZA",
  "CIDRZ",
  "Ministry of Health",
  "Smart Zambia",
];

const PartnersCarousel = () => {
  const items = [...partners, ...partners];

  return (
    <section className="py-10 md:py-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-[60px] mb-5 reveal reveal-up">
        <p className="text-cyan text-[12px] font-semibold tracking-[0.12em] uppercase mb-1">
          Trusted by
        </p>
        <h2 className="font-head text-[22px] md:text-[28px] font-bold text-foreground">
          Our partners
        </h2>
      </div>

      <div className="overflow-hidden">
        <div className="partners-track">
          {items.map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              className="h-14 md:h-16 px-10 md:px-14 flex items-center justify-center text-slate/60 whitespace-nowrap text-[13px] md:text-[14px] font-semibold tracking-wide uppercase"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersCarousel;
