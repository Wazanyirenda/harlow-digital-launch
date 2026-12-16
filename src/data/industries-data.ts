import { Bank, Mountains, Heart, BookOpen, Buildings, Storefront } from "@phosphor-icons/react";
import type React from "react";

export interface IndustryItem {
  slug: string;
  name: string;
  shortDesc: string;
  icon: React.ComponentType<{ size?: number; weight?: string; className?: string }>;
  /** Editorial photograph for listing cards */
  image: string;
  overview: string;
  solutions: string[];
  outcomes: string[];
}

export const industries: IndustryItem[] = [
  {
    slug: "financial-services",
    name: "Financial Services",
    shortDesc:
      "Digital banking, payment systems, regulatory compliance, and fraud detection for banks, fintechs, and insurance firms.",
    icon: Bank,
    image:
      "https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=800",
    overview:
      "We support banks, fintechs, and insurers with secure digital platforms, integrated customer journeys, and reliable data systems that meet compliance requirements while improving speed to market.",
    solutions: [
      "Core banking and fintech integrations",
      "Digital onboarding and customer portals",
      "Fraud monitoring and security controls",
      "Regulatory and audit-ready reporting",
    ],
    outcomes: [
      "Faster customer acquisition and onboarding",
      "Reduced operational and fraud risk",
      "Improved compliance and transparency",
    ],
  },
  {
    slug: "mining-resources",
    name: "Mining & Resources",
    shortDesc:
      "Operational analytics, safety systems, and AI-powered reporting for mining companies across the Copperbelt and beyond.",
    icon: Mountains,
    image:
      "https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=800",
    overview:
      "We help mining organizations modernize operational systems, unify site data, and improve visibility into production, safety, and maintenance performance across assets.",
    solutions: [
      "Operational dashboards and KPI tracking",
      "Maintenance and asset management integrations",
      "Site connectivity and secure infrastructure",
      "Safety and compliance reporting tools",
    ],
    outcomes: [
      "Better operational visibility across sites",
      "Improved maintenance planning and uptime",
      "Stronger safety and compliance execution",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    shortDesc:
      "Electronic health records, telemedicine platforms, and data systems that improve patient outcomes.",
    icon: Heart,
    image:
      "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
    overview:
      "We partner with healthcare providers to improve care delivery through secure digital records, better interoperability, and patient-centric platforms that expand access.",
    solutions: [
      "Electronic health record platforms",
      "Telemedicine and patient communication tools",
      "Clinical and administrative workflow automation",
      "Secure data exchange and analytics",
    ],
    outcomes: [
      "Higher quality and continuity of care",
      "Reduced administrative overhead",
      "Improved patient access and experience",
    ],
  },
  {
    slug: "education",
    name: "Education",
    shortDesc:
      "Student management systems, e-learning platforms, and digital infrastructure for schools and universities.",
    icon: BookOpen,
    image:
      "https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=800",
    overview:
      "We help institutions deliver better learning experiences through modern student systems, digital classrooms, and data tools that support educators and administrators.",
    solutions: [
      "Student information and admission systems",
      "Learning management and virtual classroom platforms",
      "Campus network and identity solutions",
      "Performance analytics for students and staff",
    ],
    outcomes: [
      "Improved teaching and learning continuity",
      "Faster administrative processes",
      "Data-informed academic planning",
    ],
  },
  {
    slug: "government-public-sector",
    name: "Government & Public Sector",
    shortDesc:
      "Citizen service portals, data management, and secure digital systems for government institutions.",
    icon: Buildings,
    image:
      "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
    overview:
      "We work with public institutions to digitize services, modernize internal systems, and strengthen cybersecurity while improving transparency and service delivery.",
    solutions: [
      "Citizen service and application portals",
      "Workflow digitization for public services",
      "Secure records and document management",
      "Government data interoperability platforms",
    ],
    outcomes: [
      "Faster and more accessible citizen services",
      "Improved institutional efficiency",
      "Higher trust through service reliability",
    ],
  },
  {
    slug: "retail-commerce",
    name: "Retail & Commerce",
    shortDesc:
      "E-commerce platforms, inventory systems, and omnichannel solutions for retailers scaling across Zambia.",
    icon: Storefront,
    image:
      "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800",
    overview:
      "We help retailers scale with connected e-commerce, inventory visibility, and customer engagement tools that support both physical and digital channels.",
    solutions: [
      "E-commerce storefronts and payment integrations",
      "Inventory and order management systems",
      "POS integration and omnichannel workflows",
      "Customer analytics and loyalty tooling",
    ],
    outcomes: [
      "Higher sales across channels",
      "Better stock and fulfillment accuracy",
      "Stronger customer retention and engagement",
    ],
  },
];
