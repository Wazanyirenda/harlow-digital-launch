const standards = [
  { name: "ISO/IEC 27001", note: "Information security management" },
  { name: "PCI DSS v4.0", note: "Cardholder data environments" },
  { name: "SOC 2 Type II", note: "Service organisation controls" },
  { name: "NIST CSF 2.0", note: "Cybersecurity framework" },
  { name: "Zambia DPA 2021", note: "Data Protection Act" },
  { name: "GDPR", note: "EU data protection" },
  { name: "OWASP ASVS", note: "Application verification" },
  { name: "CIS Benchmarks", note: "Hardening baselines" },
];

/**
 * The frameworks we test and remediate against. Buyers in regulated sectors
 * scan for these names before they read anything else on the page.
 */
const ComplianceStrip = () => (
  <section className="shell">
    <div className="block block-white mx-auto mt-3 max-w-[var(--container)] p-7 md:p-10 lg:p-12">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div className="reveal max-w-[40rem]">
          <p className="eyebrow mb-4 text-sage-deep">Standards &amp; frameworks</p>
          <h2 className="text-h2 text-foreground">
            We work to the frameworks your auditors use.
          </h2>
        </div>
        <p className="reveal max-w-[22rem] text-small leading-relaxed text-slate">
          Assessments are mapped to named controls, so findings land directly in
          your existing compliance evidence rather than in a separate document.
        </p>
      </div>

      <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {standards.map((std, i) => (
          <li
            key={std.name}
            className={`reveal reveal-up d${(i % 4) + 1} bg-white p-5 md:p-6`}
          >
            <p className="mb-1 text-h4 text-foreground">{std.name}</p>
            <p className="text-meta text-slate-2">{std.note}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ComplianceStrip;
