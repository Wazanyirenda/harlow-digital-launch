import { Globe, ShieldCheck, Wrench, Cloud, Brain, HardDrives } from "@phosphor-icons/react";
import type React from "react";

export interface ServiceItem {
  slug: string;
  name: string;
  shortDesc: string;
  icon: React.ComponentType<{ size?: number; weight?: string; className?: string }>;
  /** Editorial photograph for listing tiles and the detail hero */
  image: string;
  overview: string;
  capabilities: string[];
  outcomes: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "web-app-development",
    name: "Web & App Development",
    shortDesc: "Custom websites, web applications, and mobile apps built for performance, scale, and security.",
    icon: Globe,
    image:
      "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200",
    overview:
      "We design and build digital products that are reliable, scalable, and aligned to your business goals. From marketing websites to business-critical web platforms, our teams handle strategy, UX, development, testing, and support.",
    capabilities: [
      "Custom website and portal development",
      "React and modern frontend engineering",
      "Mobile-ready web applications",
      "API integrations and backend services",
    ],
    outcomes: [
      "Faster delivery of digital experiences",
      "Improved customer engagement and conversion",
      "Lower maintenance through modern architecture",
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    shortDesc: "Penetration testing, vulnerability assessments, security audits, and 24/7 threat monitoring.",
    icon: ShieldCheck,
    image:
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    overview:
      "Our cybersecurity services help organizations reduce risk, protect sensitive data, and stay ahead of evolving threats. We combine offensive testing, defensive monitoring, and practical remediation support.",
    capabilities: [
      "Penetration testing and vulnerability assessments",
      "Security architecture reviews",
      "Security policy and compliance support",
      "Monitoring and incident response readiness",
    ],
    outcomes: [
      "Reduced attack surface and security gaps",
      "Improved compliance posture",
      "Stronger operational resilience",
    ],
  },
  {
    slug: "managed-it-services",
    name: "Managed IT Services",
    shortDesc: "Full IT outsourcing - helpdesk, infrastructure management, and proactive system monitoring.",
    icon: Wrench,
    image:
      "https://images.pexels.com/photos/256219/pexels-photo-256219.jpeg?auto=compress&cs=tinysrgb&w=1200",
    overview:
      "We act as an extension of your internal team to keep systems stable, secure, and efficient. Our managed services provide predictable support and proactive maintenance for day-to-day IT operations.",
    capabilities: [
      "Service desk and end-user support",
      "Infrastructure administration",
      "Device and endpoint management",
      "Proactive monitoring and maintenance",
    ],
    outcomes: [
      "Higher uptime and reliability",
      "Faster issue resolution for users",
      "Predictable IT support costs",
    ],
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud & Infrastructure",
    shortDesc: "Cloud migration, architecture design, and managed hosting on AWS, Azure, and Google Cloud.",
    icon: Cloud,
    image:
      "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1200",
    overview:
      "We help you modernize legacy infrastructure and adopt cloud platforms with confidence. Our experts plan, migrate, and optimize environments for performance, availability, and cost control.",
    capabilities: [
      "Cloud strategy and migration planning",
      "Infrastructure architecture and setup",
      "High-availability and backup design",
      "Cost and performance optimization",
    ],
    outcomes: [
      "Improved scalability and flexibility",
      "Better business continuity",
      "More efficient infrastructure spend",
    ],
  },
  {
    slug: "ai-data-analytics",
    name: "AI & Data Analytics",
    shortDesc: "Business intelligence dashboards, predictive analytics, and custom AI model development.",
    icon: Brain,
    image:
      "https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=1200",
    overview:
      "We turn data into clear decisions and practical automation. From executive dashboards to machine learning use cases, we help teams use data to improve speed, quality, and outcomes.",
    capabilities: [
      "Data pipeline and reporting setup",
      "BI dashboards and KPI frameworks",
      "Forecasting and predictive models",
      "AI-assisted workflow automation",
    ],
    outcomes: [
      "Better visibility across operations",
      "Data-driven strategic decisions",
      "Increased efficiency through automation",
    ],
  },
  {
    slug: "enterprise-systems",
    name: "Enterprise Systems",
    shortDesc: "ERP implementation, CRM integration, and custom enterprise software solutions.",
    icon: HardDrives,
    image:
      "https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=1200",
    overview:
      "We implement and integrate enterprise platforms that improve operational control across finance, HR, customer engagement, and supply chain functions. We focus on adoption, integration, and measurable impact.",
    capabilities: [
      "ERP and CRM implementation support",
      "System integration and data mapping",
      "Workflow and process automation",
      "Change management and user onboarding",
    ],
    outcomes: [
      "Connected business systems and data",
      "Higher process efficiency across teams",
      "Greater visibility for decision makers",
    ],
  },
];
