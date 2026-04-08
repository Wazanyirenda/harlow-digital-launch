import {
  Bank,
  BookOpen,
  Brain,
  Buildings,
  Cloud,
  Factory,
  Globe,
  HardDrives,
  Heart,
  Mountains,
  ShieldCheck,
  Storefront,
  Wrench,
} from "@phosphor-icons/react";
import type React from "react";

export type ContentIconKey =
  | "globe"
  | "shield-check"
  | "wrench"
  | "cloud"
  | "brain"
  | "hard-drives"
  | "bank"
  | "mountains"
  | "heart"
  | "book-open"
  | "buildings"
  | "storefront"
  | "factory";

export type ContentIconComponent = React.ComponentType<{
  size?: number;
  weight?: string;
  className?: string;
}>;

export const contentIconMap: Record<ContentIconKey, ContentIconComponent> = {
  globe: Globe,
  "shield-check": ShieldCheck,
  wrench: Wrench,
  cloud: Cloud,
  brain: Brain,
  "hard-drives": HardDrives,
  bank: Bank,
  mountains: Mountains,
  heart: Heart,
  "book-open": BookOpen,
  buildings: Buildings,
  storefront: Storefront,
  factory: Factory,
};

export const serviceIconOptions: Array<{ value: ContentIconKey; label: string }> = [
  { value: "globe", label: "Globe" },
  { value: "shield-check", label: "Shield Check" },
  { value: "wrench", label: "Wrench" },
  { value: "cloud", label: "Cloud" },
  { value: "brain", label: "Brain" },
  { value: "hard-drives", label: "Hard Drives" },
  { value: "buildings", label: "Buildings" },
  { value: "factory", label: "Factory" },
];

export const industryIconOptions: Array<{ value: ContentIconKey; label: string }> = [
  { value: "bank", label: "Bank" },
  { value: "mountains", label: "Mountains" },
  { value: "heart", label: "Heart" },
  { value: "book-open", label: "Book Open" },
  { value: "buildings", label: "Buildings" },
  { value: "storefront", label: "Storefront" },
  { value: "factory", label: "Factory" },
  { value: "globe", label: "Globe" },
];

export function getContentIcon(iconKey: string | null | undefined): ContentIconComponent {
  if (iconKey && iconKey in contentIconMap) {
    return contentIconMap[iconKey as ContentIconKey];
  }
  return Globe;
}
