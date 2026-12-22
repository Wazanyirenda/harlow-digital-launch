/**
 * Per-service depth for the `/services/:slug` pages.
 *
 * Kept separate from services-data.ts so the catalogue stays readable: that
 * file answers "what do we sell", this one answers "what actually happens if
 * we buy it". Cybersecurity carries the most detail — it is the flagship
 * practice and the page most buyers land on.
 */

export interface ServiceDetailContent {
  /** Hard facts a buyer scans for before reading prose */
  specs: { k: string; v: string }[];
  /** How the engagement runs */
  process: { title: string; body: string }[];
  /** Concrete artefacts handed over */
  deliverables: string[];
  /** Where this service is most often bought */
  sectors: string[];
  faqs: { q: string; a: string }[];
}

export const serviceDetail: Record<string, ServiceDetailContent> = {
  cybersecurity: {
    specs: [
      { k: "Typical engagement", v: "2–4 weeks for a test, ongoing for monitoring" },
      { k: "Methodology", v: "OWASP ASVS, PTES, NIST CSF 2.0" },
      { k: "Team", v: "Named engineers, OSCP and CREST certified" },
      { k: "Retest", v: "Included free within 90 days" },
      { k: "Reporting", v: "Executive summary plus full technical report" },
    ],
    process: [
      {
        title: "Scope and rules of engagement",
        body: "We agree in writing what is in scope, what is explicitly excluded, the testing window, and a named contact on both sides who can halt the work at any moment.",
      },
      {
        title: "Reconnaissance and testing",
        body: "Automated discovery followed by manual testing. Automation finds the known; people find the logic flaws, chained exploits and business-process gaps that scanners never report.",
      },
      {
        title: "Validation and triage",
        body: "Every finding is reproduced and rated against real exposure in your environment, not by CVSS alone. A critical on an isolated host is not a critical to your business.",
      },
      {
        title: "Readout and remediation",
        body: "A live session with your engineers to walk the findings, then support while you fix them — and a free retest to confirm the fixes hold.",
      },
    ],
    deliverables: [
      "Executive summary written for a board, not an engineer",
      "Technical report with reproduction steps and evidence per finding",
      "Risk-rated remediation plan with suggested sequencing",
      "Raw artefacts — scan output, logs and proof-of-concept scripts",
      "Free retest of remediated findings within 90 days",
      "Attestation letter for auditors and clients who ask",
    ],
    sectors: ["Financial Services", "Government & Public Sector", "Healthcare"],
    faqs: [
      {
        q: "Will testing take our systems down?",
        a: "Denial-of-service techniques are excluded by default and only ever run against a staging environment with written agreement. Anything with real disruption risk is flagged during scoping, and you can rule it out.",
      },
      {
        q: "Can you test during business hours?",
        a: "Yes, and usually we should — testing out of hours misses the behaviour of a system under real load. Where that is not acceptable we agree a window that fits your operations.",
      },
      {
        q: "What if you find something critical mid-test?",
        a: "We stop and tell you the same day rather than saving it for the report. Critical findings reach you by phone, with enough detail to start containment immediately.",
      },
    ],
  },

  "web-app-development": {
    specs: [
      { k: "Typical engagement", v: "6 weeks – 6 months" },
      { k: "Stack", v: "React, TypeScript, Node, Postgres" },
      { k: "Delivery", v: "Two-week cycles against a working system" },
      { k: "Handover", v: "Source, documentation and a trained team" },
    ],
    process: [
      {
        title: "Discovery and architecture",
        body: "We map the real constraints — users, integrations, data, compliance — and agree an architecture before writing production code.",
      },
      {
        title: "Design and prototype",
        body: "Interface work reviewed against real content, not placeholder text, so decisions survive contact with your actual data.",
      },
      {
        title: "Build in cycles",
        body: "Short iterations against a deployed environment you can use. Progress is visible in the product rather than in a status report.",
      },
      {
        title: "Launch and transfer",
        body: "Deployment, monitoring and runbooks, then knowledge transfer so your team can operate and extend what we built.",
      },
    ],
    deliverables: [
      "Working application deployed to your environment",
      "Source code and infrastructure-as-code in your repositories",
      "Architecture decision records explaining the trade-offs",
      "Runbooks for deployment, rollback and common failures",
      "Handover sessions with your engineering team",
    ],
    sectors: ["Financial Services", "Education", "Retail & Commerce"],
    faqs: [
      {
        q: "Do we own the code?",
        a: "Entirely, from the first commit. Work happens in your repositories where possible, and there are no licence terms that keep you dependent on us.",
      },
      {
        q: "Can you work with our existing codebase?",
        a: "Yes. Most engagements are extensions or rescues rather than greenfield. We start by reading what is there and telling you honestly what should be kept.",
      },
      {
        q: "What happens if requirements change mid-build?",
        a: "They always do. Changes are quoted separately rather than absorbed silently, so the trade-off between scope, time and cost stays visible to you.",
      },
    ],
  },

  "managed-it-services": {
    specs: [
      { k: "Coverage", v: "Business hours or 24/7, by agreement" },
      { k: "Response", v: "Agreed in the service schedule" },
      { k: "Minimum term", v: "3 months" },
      { k: "Reporting", v: "Monthly, with trends not just ticket counts" },
    ],
    process: [
      {
        title: "Estate assessment",
        body: "We inventory what you actually run — not what the asset register claims — including the machines nobody has logged into for a year.",
      },
      {
        title: "Stabilise",
        body: "Patching, backup verification and the handful of fixes that remove most of your recurring tickets.",
      },
      {
        title: "Operate",
        body: "Helpdesk, monitoring and proactive maintenance, with the same named engineers rather than whoever is free.",
      },
      {
        title: "Improve",
        body: "Monthly review of what broke and why, with a standing programme to remove the causes rather than re-closing the same tickets.",
      },
    ],
    deliverables: [
      "Asset and software inventory, kept current",
      "Patch and backup compliance reporting",
      "Monthly service review with trend analysis",
      "Documented runbooks for recurring issues",
      "A named engineer who knows your estate",
    ],
    sectors: ["Education", "Healthcare", "Retail & Commerce"],
    faqs: [
      {
        q: "Do you replace our internal IT team?",
        a: "Usually we extend it. The common pattern is us taking monitoring, patching and out-of-hours cover so your own people can work on things specific to your business.",
      },
      {
        q: "What happens to our existing tooling?",
        a: "We work with what you own. Where a gap genuinely needs new tooling we say so and explain why, rather than migrating you onto a stack we happen to resell.",
      },
      {
        q: "How do you handle after-hours emergencies?",
        a: "Under the response time in your service schedule, through a rostered on-call engineer — not a shared inbox checked the next morning.",
      },
    ],
  },

  "cloud-infrastructure": {
    specs: [
      { k: "Platforms", v: "AWS, Azure, Google Cloud" },
      { k: "Typical engagement", v: "4 weeks – 4 months" },
      { k: "Baseline", v: "CIS Benchmarks, provider well-architected reviews" },
      { k: "Output", v: "Infrastructure as code, in your repositories" },
    ],
    process: [
      {
        title: "Current-state review",
        body: "What runs where, what it costs, what is exposed, and what would happen if the primary region went away this afternoon.",
      },
      {
        title: "Target architecture",
        body: "A design with the trade-offs written down — cost against resilience, simplicity against flexibility — so the choices are yours to make.",
      },
      {
        title: "Migrate or build",
        body: "Incremental moves with rollback at every step. No big-bang cutovers unless the architecture genuinely leaves no alternative.",
      },
      {
        title: "Harden and hand over",
        body: "Baseline hardening, monitoring, cost controls, and documentation your team can operate from without calling us.",
      },
    ],
    deliverables: [
      "Infrastructure as code in your own repositories",
      "Architecture diagrams and decision records",
      "Cost baseline with optimisation recommendations",
      "Security posture report against CIS Benchmarks",
      "Disaster recovery runbook, tested at least once",
    ],
    sectors: ["Financial Services", "Mining & Resources", "Government & Public Sector"],
    faqs: [
      {
        q: "Will moving to cloud cost us more?",
        a: "Sometimes, and we will tell you when. Lift-and-shift of an inefficient estate usually costs more; the savings come from re-architecting, and we size that honestly before you commit.",
      },
      {
        q: "Can you work with data residency requirements?",
        a: "Yes. Region selection, data classification and residency controls are part of the architecture work, not an afterthought bolted on at review.",
      },
      {
        q: "What about our systems that cannot move?",
        a: "Hybrid is a legitimate end state, not a failure. Some workloads should stay where they are, and we design the connectivity and controls around that.",
      },
    ],
  },

  "ai-data-analytics": {
    specs: [
      { k: "Typical engagement", v: "6 weeks – 4 months" },
      { k: "Starting point", v: "A decision you cannot currently make" },
      { k: "Governance", v: "Data lineage and access controls from day one" },
      { k: "Output", v: "Working pipeline plus the dashboard on top of it" },
    ],
    process: [
      {
        title: "Decision framing",
        body: "We start from a decision someone needs to make, not from the data you happen to hold. That is what keeps analytics work from becoming decoration.",
      },
      {
        title: "Data readiness",
        body: "An honest assessment of quality, coverage and lineage. Most analytics projects fail here, and it is cheaper to find out in week one.",
      },
      {
        title: "Build and validate",
        body: "Pipelines and models built incrementally, validated against outcomes you can check rather than accuracy metrics alone.",
      },
      {
        title: "Operationalise",
        body: "Monitoring for drift, documented retraining, and handover so the system does not quietly decay once we leave.",
      },
    ],
    deliverables: [
      "Data quality and lineage assessment",
      "Production pipelines with monitoring",
      "Dashboards built for the decision, not the dataset",
      "Model documentation including known limitations",
      "Governance notes covering access and retention",
    ],
    sectors: ["Mining & Resources", "Financial Services", "Healthcare"],
    faqs: [
      {
        q: "Do we have enough data for this?",
        a: "Often less than you think is needed, sometimes more than you have. We assess that in the first fortnight and will tell you if the honest answer is not yet.",
      },
      {
        q: "Will you use our data to train shared models?",
        a: "No. Your data is used for your engagement only, held under the retention schedule you set, and never pooled across clients.",
      },
      {
        q: "What if the model is wrong?",
        a: "It will be, some of the time. We document known limitations and failure modes up front, and design the process around the model so a wrong answer is caught rather than acted on.",
      },
    ],
  },

  "enterprise-systems": {
    specs: [
      { k: "Typical engagement", v: "3 – 12 months" },
      { k: "Scope", v: "ERP, CRM and custom line-of-business systems" },
      { k: "Approach", v: "Integrate and extend before replacing" },
      { k: "Handover", v: "Documentation and training for your team" },
    ],
    process: [
      {
        title: "Process mapping",
        body: "How work actually flows through your organization today, including the spreadsheets and workarounds that never appear in the official process.",
      },
      {
        title: "Fit assessment",
        body: "Where the system should bend to your process and where your process should bend to the system. Getting this backwards is what makes ERP projects fail.",
      },
      {
        title: "Configure and integrate",
        body: "Implementation in stages, with each stage usable on its own, so value arrives before the end of the programme.",
      },
      {
        title: "Adopt",
        body: "Training, documentation and a support period. A system nobody uses is a more expensive failure than one that was never built.",
      },
    ],
    deliverables: [
      "Current and target process documentation",
      "Configured system with integrations in place",
      "Data migration with reconciliation evidence",
      "Role-based training materials and sessions",
      "Post-go-live support period",
    ],
    sectors: ["Financial Services", "Mining & Resources", "Government & Public Sector"],
    faqs: [
      {
        q: "Do we have to replace our current system?",
        a: "Usually not. Integrating and extending what you have is cheaper, less disruptive and lower risk. We recommend replacement only when the existing system genuinely cannot carry the requirement.",
      },
      {
        q: "How do you handle data migration?",
        a: "In stages, with reconciliation at each one, and a rollback path until the final cutover. You see the numbers reconcile before we switch anything off.",
      },
      {
        q: "What about user resistance?",
        a: "Treated as a design input rather than a training problem. If people are working around the system, the system is usually wrong, and we would rather find that in week three than month nine.",
      },
    ],
  },
};
