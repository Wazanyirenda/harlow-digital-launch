import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { value: "50+", label: "Clients served" },
  { value: "200+", label: "Projects delivered" },
  { value: "15+", label: "Team members" },
  { value: "5", label: "Years of excellence" },
];

const values = [
  { title: "Excellence", desc: "We hold ourselves to the highest standard in every line of code and every client interaction." },
  { title: "Integrity", desc: "We are transparent, honest, and always act in the best interest of our clients." },
  { title: "Innovation", desc: "We embrace new technologies and creative problem-solving to deliver results that matter." },
  { title: "Impact", desc: "We measure our success by the real-world outcomes we create for the organizations we serve." },
];

const About = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      <section className="py-24 md:py-32 px-6 md:px-[60px] max-w-[1400px] mx-auto">
        <div className="reveal">
          <p className="text-cyan text-[13px] font-medium tracking-widest uppercase mb-4">About us</p>
          <h1 className="font-head text-[40px] md:text-[56px] font-extrabold leading-[1.1] text-foreground max-w-[700px] mb-6">
            Building technology that moves Africa forward
          </h1>
          <p className="text-slate text-[18px] max-w-[600px] leading-relaxed">
            Harlow Digital is a technology consultancy headquartered in Lusaka, Zambia. We help businesses and institutions build, secure, and modernize their digital operations across Sub-Saharan Africa.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className={`reveal d${(i % 3) + 1} text-center p-8 border border-border rounded bg-navy-2`}>
              <div className="font-head text-[40px] font-extrabold text-cyan mb-1">{s.value}</div>
              <div className="text-slate text-[14px]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="px-6 md:px-[60px] max-w-[1400px] mx-auto pb-24">
        <h2 className="font-head text-[28px] font-bold text-foreground mb-10 reveal">Our values</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <div key={i} className={`reveal d${(i % 3) + 1} p-8 border border-border rounded bg-navy-2`}>
              <h3 className="font-head text-[20px] font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-slate text-[15px] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default About;
