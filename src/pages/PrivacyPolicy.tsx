import SiteHeader from "@/components/SiteHeader";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Who we are",
    body: `Harlow Digital Limited ("Harlow Digital", "we", "us", or "our") is a technology consultancy registered in Zambia. Our registered office is in Lusaka, Zambia.\n\nIf you have any questions about this Privacy Policy or how we handle your personal information, please contact us at wazama02@gmail.com.`,
  },
  {
    title: "2. Information we collect",
    body: `We may collect the following categories of personal information:\n\n**Information you provide directly** — name, email address, phone number, company name, and the content of any enquiry or message you send us through our website contact forms or by email.\n\n**Usage data** — your IP address, browser type, operating system, referring URLs, pages viewed, and the date and time of your visit. This is collected automatically when you browse our site.\n\n**Cookies and tracking technologies** — please see our Cookie Policy for full details.`,
  },
  {
    title: "3. How we use your information",
    body: `We use the personal information we collect to:\n\n• Respond to enquiries and provide the services you have requested.\n• Send you information about our services, case studies, or events where you have given consent or where we have a legitimate interest.\n• Improve and maintain our website and services.\n• Comply with any legal or regulatory obligations.\n\nWe will not sell, rent, or share your personal information with third parties for their own marketing purposes.`,
  },
  {
    title: "4. Legal basis for processing",
    body: `We process your personal information on the following legal bases:\n\n• **Contractual necessity** — processing required to deliver a service you have engaged us to provide.\n• **Legitimate interests** — for example, to improve our website and services, or to send relevant professional communications.\n• **Consent** — where you have explicitly opted in, for example to receive our newsletter.\n• **Legal obligation** — where we are required by law to process your data.`,
  },
  {
    title: "5. Data retention",
    body: `We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, or as required by law. Enquiry records are typically retained for up to 3 years. You may request deletion of your data at any time by contacting us.`,
  },
  {
    title: "6. Sharing your information",
    body: `We may share your information with:\n\n• **Service providers** we engage to operate our business (e.g. hosting providers, email platforms), who are bound by confidentiality obligations and may only use data on our instructions.\n• **Professional advisers** such as lawyers, accountants, or auditors, where required.\n• **Regulatory authorities** where we are required by law.\n\nAll third-party processors are required to maintain appropriate security measures.`,
  },
  {
    title: "7. International transfers",
    body: `Some of our service providers are based outside Zambia. Where we transfer data internationally we take appropriate steps to ensure that your personal information receives an equivalent level of protection, including the use of standard contractual clauses or equivalent safeguards.`,
  },
  {
    title: "8. Your rights",
    body: `You have the right to:\n\n• **Access** the personal information we hold about you.\n• **Correct** any inaccurate or incomplete information.\n• **Erase** your personal information where we no longer have a valid reason to retain it.\n• **Restrict** or **object** to certain types of processing.\n• **Withdraw consent** at any time where processing is based on consent.\n\nTo exercise any of these rights, please email us at wazama02@gmail.com. We will respond within 30 days.`,
  },
  {
    title: "9. Security",
    body: `We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, disclosure, alteration, or destruction. However, no transmission over the internet is completely secure and we cannot guarantee absolute security.`,
  },
  {
    title: "10. Changes to this policy",
    body: `We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. We encourage you to review this policy periodically. Continued use of our website after changes are posted constitutes your acceptance of the updated policy.`,
  },
];

const PrivacyPolicy = () => (
  <div className="min-h-screen">
      <Seo
        title="Privacy Policy"
        description="How Harlow Digital collects, uses and protects personal information, in line with Zambia's Data Protection Act."
        path="/privacy-policy"
      />
    <SiteHeader />

    {/* Hero */}
    <section className="pt-24 pb-12 md:pt-32 md:pb-16 container-site border-b border-border">
      <p className="text-cyan text-[12px] font-semibold tracking-[0.16em] uppercase mb-3">Legal</p>
      <h1 className="font-head text-[38px] md:text-[52px] font-extrabold leading-[1.08] text-foreground max-w-[640px] mb-4">
        Privacy Policy
      </h1>
      <p className="text-slate text-[15px] max-w-[540px] leading-relaxed">
        This policy explains how Harlow Digital collects, uses, and protects your personal information.
      </p>
      <p className="text-slate-2 text-[12px] mt-6">Last updated: 8 April 2026</p>
    </section>

    {/* Content */}
    <div className="max-w-[800px] mx-auto container-site section-y-sm md:py-20 space-y-12">
      {sections.map((s) => (
        <div key={s.title}>
          <h2 className="font-head text-[17px] font-bold text-foreground mb-4">{s.title}</h2>
          <div className="space-y-3">
            {s.body.split("\n\n").map((para, i) => (
              <p key={i} className="text-slate text-[14px] leading-[1.8]">
                {para.split(/\*\*(.*?)\*\*/g).map((part, j) =>
                  j % 2 === 1 ? (
                    <strong key={j} className="font-semibold text-foreground">
                      {part}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </p>
            ))}
          </div>
        </div>
      ))}

      {/* Bottom links */}
      <div className="pt-8 border-t border-border flex flex-wrap gap-6 text-[13px]">
        <Link to="/cookie-policy" className="text-cyan hover:underline">Cookie Policy</Link>
        <Link to="/accessibility" className="text-cyan hover:underline">Accessibility Statement</Link>
        <a href="mailto:wazama02@gmail.com" className="text-cyan hover:underline">Contact us</a>
      </div>
    </div>

    <Footer />
  </div>
);

export default PrivacyPolicy;
