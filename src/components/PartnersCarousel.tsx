import { useQuery } from "@tanstack/react-query";
import { listPartners } from "@/lib/cms-api";

const PartnersCarousel = () => {
  const { data = [] } = useQuery({
    queryKey: ["partners", "carousel"],
    queryFn: listPartners,
  });

  if (data.length === 0) return null;

  const cmsItems = [...data, ...data];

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
          {cmsItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="h-16 md:h-20 px-10 md:px-14 flex items-center justify-center text-slate/60 whitespace-nowrap text-[13px] md:text-[14px] font-semibold tracking-wide uppercase"
            >
              {item.logo_url ? (
                <img
                  src={item.logo_url}
                  alt={item.name}
                  className="h-10 md:h-12 w-auto max-w-[200px] md:max-w-[240px] object-contain opacity-90"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span>{item.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersCarousel;
