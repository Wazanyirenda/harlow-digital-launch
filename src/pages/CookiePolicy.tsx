import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const cookieTypes = [
  {
    name: "Strictly necessary",
    required: true,
    desc: "These cookies are essential for the website to function and cannot be disabled. They are usually set in response to actions you take, such as setting your privacy preferences or filling in forms.",
    examples: "Session state, CSRF protection tokens.",
  },
  {
    name: "Performance & analytics",
    required: false,
    desc: "These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve the site experience.",
    examples: "Page views, scroll depth, session duration.",
  },
  {
    name: "Functional",
    required: false,
    desc: "These cookies allow the website to remember choices you make (such as your language or region) and provide enhanced, more personal features.",
    examples: "Language preferences, form auto-fill.",
  },
  {
    name: "Marketing & targeting",
    required: false,
    desc: "These cookies may be set through our site by advertising partners. They may be used to build a profile of your interests and show you relevant adverts on other sites.",
    examples: "Retargeting pixels, ad campaign measurement.",
  },
];

const sections = [
  {
    title: "1. What are cookies?",
    body: `Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the site's owners.\n\nCookies do not contain any information that personally identifies you by itself, but personal information that we store about you may be linked to the information stored in and obtained from cookies.`,
  },
  {
    title: "2. How we use cookies",
    body: `We use cookies and similar tracking technologies (such as web beacons and pixels) to operate our website, analyse usage, and support our marketing activities. The categories of cookies we use are described in the table above.`,
  },
  {
    title: "3. Third-party cookies",
    body: `Some cookies are placed by third-party services that appear on our pages. We do not control these third parties and their use of cookies is governed by their own privacy policies. Common third parties may include analytics providers and social media platforms.`,
  },
  {
    title: "4. Managing cookies",
    body: `You can control and/or delete cookies as you wish. You can delete all cookies that are already on your device and you can set most browsers to prevent them from being placed.\n\nPlease note that if you disable cookies some parts of our website may not work correctly. To find out more about cookies, including how to see what cookies have been set and how to manage and delete them, visit www.allaboutcookies.org.\n\nMost browsers also allow you to manage cookie settings through their settings menu. The steps vary by browser — look for "Privacy", "Security", or "Cookies" in your browser settings.`,
  },
  {
    title: "5. Changes to this policy",
    body: `We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our data practices. When we do, we will revise the "Last updated" date below. We encourage you to check this page periodically.`,
  },
];

const CookiePolicy = () => (
  <div className="min-h-screen">
      <Seo
        title="Cookie Policy"
        description="How Harlow Digital uses cookies and similar technologies on this website."
        path="/cookie-policy"
      />
    <SiteHeader />

    {/* Hero */}
    <section className="pt-24 pb-12 md:pt-32 md:pb-16 container-site border-b border-border">
      <p className="text-cyan text-[12px] font-semibold tracking-[0.16em] uppercase mb-3">Legal</p>
      <h1 className="font-head text-[38px] md:text-[52px] font-extrabold leading-[1.08] text-foreground max-w-[640px] mb-4">
        Cookie Policy
      </h1>
      <p className="text-slate text-[15px] max-w-[540px] leading-relaxed">
        This policy explains how Harlow Digital uses cookies and similar technologies on our website.
      </p>
      <p className="text-slate-2 text-[12px] mt-6">Last updated: 8 April 2026</p>
    </section>

    <div className="max-w-[800px] mx-auto container-site section-y-sm md:py-20 space-y-12">

      {/* Cookie type cards */}
      <div>
        <h2 className="font-head text-[17px] font-bold text-foreground mb-6">Cookie categories we use</h2>
        <div className="space-y-3">
          {cookieTypes.map((ct) => (
            <div key={ct.name} className="surface p-5">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-head font-semibold text-[14px] text-foreground">{ct.name}</h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    ct.required
                      ? "bg-emerald-500/12 text-emerald-400"
                      : "bg-navy-3 text-slate-2"
                  }`}
                >
                  {ct.required ? "Always on" : "Optional"}
                </span>
              </div>
              <p className="text-slate text-[13px] leading-relaxed mb-2">{ct.desc}</p>
              <p className="text-slate-2 text-[12px]">
                <span className="font-medium text-slate-2">Examples: </span>
                {ct.examples}
              </p>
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

      {/* Bottom links */}
      <div className="pt-8 border-t border-border flex flex-wrap gap-6 text-[13px]">
        <Link to="/privacy-policy" className="text-cyan hover:underline">Privacy Policy</Link>
        <Link to="/accessibility" className="text-cyan hover:underline">Accessibility Statement</Link>
        <a href="mailto:wazama02@gmail.com" className="text-cyan hover:underline">Contact us</a>
      </div>
    </div>

    <Footer />
  </div>
);

export default CookiePolicy;
