import type { CareerPosition, HighlightPost, NewsPost } from "@/types/cms";

/** Used when Supabase env vars are not set — keeps the site usable locally. */
export const FALLBACK_NEWS: NewsPost[] = [
  {
    id: "fb-news-1",
    slug: "harlow-launches-managed-it-lusaka",
    title: "Harlow Digital launches full managed IT services for Lusaka corporates",
    excerpt:
      "New service tier provides 24/7 monitoring, helpdesk, and proactive infrastructure management.",
    body: `Organizations across Lusaka can now outsource their entire technology operation to a single trusted partner under one monthly retainer.

The programme includes 24/7 monitoring, a dedicated helpdesk, patch management, backup and disaster recovery planning, and quarterly strategic reviews with your leadership team.

Contact us to schedule a discovery call and receive a tailored scope for your organization.`,
    category: "Company",
    published: true,
    published_at: "2026-03-01T00:00:00.000Z",
  },
  {
    id: "fb-news-2",
    slug: "cybersecurity-audit-smes-k25000",
    title: "New cybersecurity audit package now available for SMEs from K25,000",
    excerpt:
      "Affordable, comprehensive security assessments designed specifically for small and medium businesses.",
    body: `We are introducing a fixed-price cybersecurity audit package for SMEs starting at K25,000. The engagement includes vulnerability scanning, penetration testing aligned to your risk profile, and a prioritized remediation report you can act on immediately.

Most breaches target organizations that believed they were too small to be noticed. This package is designed to close that gap without enterprise pricing.`,
    category: "Cybersecurity",
    published: true,
    published_at: "2026-02-15T00:00:00.000Z",
  },
  {
    id: "fb-news-3",
    slug: "partnerships-institutions-digital-adoption",
    title: "Harlow Digital partners with institutions to accelerate digital adoption",
    excerpt:
      "Strategic partnerships aim to bring enterprise-grade technology to more Zambian organizations.",
    body: `We are working with schools, clinics, and public-sector bodies to accelerate responsible digital adoption. Eligible institutions can access discounted transformation roadmaps, implementation support, and training for staff.

If you represent an institution that wants to modernize operations while managing budget constraints, our partnerships team would like to hear from you.`,
    category: "Partnerships",
    published: true,
    published_at: "2026-02-01T00:00:00.000Z",
  },
];

export const FALLBACK_HIGHLIGHTS: HighlightPost[] = [
  {
    id: "fb-hl-1",
    slug: "zambian-business-websites-that-work",
    title: "Why every Zambian business needs a website that actually works",
    description:
      "Having a website and having a website that converts customers are two completely different things.",
    body: `A brochure site that nobody finds is not an asset—it is a cost. We break down what separates sites that generate leads from those that sit unused, including performance, trust signals, mobile experience, and local SEO for Zambian search behavior.`,
    category: "Web Development",
    sort_order: 1,
    published: true,
  },
  {
    id: "fb-hl-2",
    slug: "cybersecurity-threat-unprepared",
    title: "The cybersecurity threat most businesses are completely unprepared for",
    description:
      "80% of cyberattacks target small and medium businesses. Most never recover.",
    body: `Attackers automate scans against thousands of small networks. The breach that matters is rarely sophisticated—it is the unpatched server or reused password. We outline the controls that matter most for SMEs in our region and how to phase investment realistically.`,
    category: "Cybersecurity",
    sort_order: 2,
    published: true,
  },
  {
    id: "fb-hl-3",
    slug: "ai-competitive-business-africa",
    title: "How AI is changing what it means to run a competitive business in Africa",
    description:
      "The organizations that move first on AI will not just work faster—they will operate in a different league.",
    body: `From customer service copilots to automated reporting and predictive maintenance, AI is shifting the baseline for operational excellence. We discuss pragmatic first steps that do not require a massive data science team.`,
    category: "AI & Automation",
    sort_order: 3,
    published: true,
  },
];

export const FALLBACK_CAREERS: CareerPosition[] = [
  {
    id: "fb-job-1",
    slug: "senior-full-stack-developer",
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "Lusaka, Zambia",
    employment_type: "Full-time",
    body: `We are looking for an experienced developer comfortable owning features end-to-end: React/TypeScript on the front end, APIs and databases on the back end, and production operations.

You will work directly with clients across industries and help shape our internal platform standards.

Requirements: 5+ years professional experience, strong TypeScript, experience with cloud deployments, and excellent written English.`,
    published: true,
  },
  {
    id: "fb-job-2",
    slug: "cybersecurity-consultant",
    title: "Cybersecurity Consultant",
    department: "Security",
    location: "Lusaka, Zambia (hybrid)",
    employment_type: "Full-time",
    body: `Join our security practice to deliver assessments, architecture reviews, and remediation guidance for enterprises and regulated institutions.

Ideal candidates bring certifications such as CISSP, CEH, or equivalent experience, and can communicate risk clearly to non-technical stakeholders.`,
    published: true,
  },
];
