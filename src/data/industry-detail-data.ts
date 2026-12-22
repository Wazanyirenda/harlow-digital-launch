/**
 * Per-industry depth for the `/industries/:slug` pages.
 *
 * The listing page says which sectors we serve; this says what is actually
 * different about working in each one — the obligations, the pressure points,
 * and which services get bought first.
 */

export interface IndustryDetailContent {
  /** Obligations a buyer in this sector is measured against */
  regulatory: { k: string; v: string }[];
  /** What tends to be the real problem here */
  pressures: { title: string; body: string }[];
  /** Services most often bought by this sector, as slugs */
  services: string[];
}

export const industryDetail: Record<string, IndustryDetailContent> = {
  "financial-services": {
    regulatory: [
      { k: "Bank of Zambia", v: "Supervisory directives and reporting" },
      { k: "PCI DSS v4.0", v: "Cardholder data environments" },
      { k: "AML / KYC", v: "Customer due diligence and monitoring" },
      { k: "Data Protection Act", v: "Customer personal data" },
    ],
    pressures: [
      { title: "Fraud moves faster than policy", body: "Controls written for last year's attack patterns. Detection has to be tuned continuously, not reviewed annually." },
      { title: "Audit exposure is constant", body: "Supervisory reviews arrive with little notice. Evidence needs to be a by-product of how you operate, not a scramble." },
      { title: "Legacy core, modern edge", body: "New digital channels bolted onto a core that predates them. Most real risk sits at that seam." },
    ],
    services: ["cybersecurity", "cloud-infrastructure", "enterprise-systems"],
  },
  "mining-resources": {
    regulatory: [
      { k: "Mine safety regulation", v: "Safety-critical system availability" },
      { k: "Environmental reporting", v: "Monitoring data integrity" },
      { k: "OT / ICS standards", v: "Operational technology segmentation" },
      { k: "Data Protection Act", v: "Workforce personal data" },
    ],
    pressures: [
      { title: "Downtime is production, not inconvenience", body: "An outage on a control system can halt output and create a safety exposure. Resilience is sized to that consequence." },
      { title: "IT and OT are converging", body: "Operational networks that were once isolated are now reachable. Segmentation is usually the highest-value work available." },
      { title: "Remote sites, thin connectivity", body: "Systems must degrade gracefully when the link drops, because at some point it will." },
    ],
    services: ["cybersecurity", "ai-data-analytics", "cloud-infrastructure"],
  },
  healthcare: {
    regulatory: [
      { k: "Patient confidentiality", v: "Clinical record access control" },
      { k: "Data Protection Act", v: "Health data as sensitive personal data" },
      { k: "Medical device software", v: "Where systems touch regulated devices" },
      { k: "Retention rules", v: "Clinical records held for defined periods" },
    ],
    pressures: [
      { title: "Availability is clinical", body: "A system down during a ward round is a patient-safety issue, not a ticket. Failover is designed accordingly." },
      { title: "Access must be fast and controlled", body: "Clinicians will work around controls that slow care. Access design has to assume that and stay auditable anyway." },
      { title: "Sensitive data, broad access", body: "Many staff need some access; almost none need all of it. Least privilege is harder here than anywhere else." },
    ],
    services: ["cybersecurity", "managed-it-services", "enterprise-systems"],
  },
  education: {
    regulatory: [
      { k: "Student record protection", v: "Academic and personal records" },
      { k: "Safeguarding", v: "Duties around minors where applicable" },
      { k: "Data Protection Act", v: "Student and staff personal data" },
    ],
    pressures: [
      { title: "Thousands of untrained users", body: "The largest group on the network is also the least security-aware. Controls have to work without relying on user judgement." },
      { title: "Seasonal load spikes", body: "Enrolment and results days generate traffic nothing else in the year comes close to." },
      { title: "Constrained budgets", body: "Work has to be sequenced so the highest-risk gaps close first, because not everything will be funded." },
    ],
    services: ["managed-it-services", "web-app-development", "cybersecurity"],
  },
  "government-public-sector": {
    regulatory: [
      { k: "Public procurement", v: "Tender and audit requirements" },
      { k: "Records retention", v: "Statutory retention and disposal" },
      { k: "Citizen data residency", v: "Where citizen data may be held" },
      { k: "Data Protection Act", v: "Citizen personal data" },
    ],
    pressures: [
      { title: "Public scrutiny of failure", body: "An outage or breach becomes a news story and a parliamentary question. The reputational cost exceeds the technical one." },
      { title: "Procurement shapes architecture", body: "What can be bought, and how, constrains what can be built. We design within that rather than against it." },
      { title: "Service continuity obligations", body: "Citizens often have no alternative provider. Availability is a duty, not a service-level preference." },
    ],
    services: ["cybersecurity", "enterprise-systems", "cloud-infrastructure"],
  },
  "retail-commerce": {
    regulatory: [
      { k: "PCI DSS v4.0", v: "Payment card handling" },
      { k: "Consumer protection", v: "Pricing, refunds and disclosure" },
      { k: "Cross-border payments", v: "Where trade crosses jurisdictions" },
      { k: "Data Protection Act", v: "Customer personal data" },
    ],
    pressures: [
      { title: "Downtime is lost revenue, hourly", body: "The cost of an outage is directly measurable, which makes the resilience trade-off unusually easy to size." },
      { title: "Payment data everywhere", body: "Card data spreads into logs, exports and support tools. Reducing where it lives is usually cheaper than protecting all of it." },
      { title: "Peak trading concentrates risk", body: "The days you can least afford an incident are the days you are most exposed." },
    ],
    services: ["cybersecurity", "web-app-development", "ai-data-analytics"],
  },
};
