export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string | null;
  published: boolean;
  published_at: string | null;
  cover_image_url?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type HighlightPost = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  body: string;
  category: string | null;
  sort_order: number;
  published: boolean;
  cover_image_url?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type CareerPosition = {
  id: string;
  slug: string;
  title: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  body: string;
  published: boolean;
  created_at?: string;
  updated_at?: string;
};

export type PartnerCompany = {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  sort_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
};

export type ServiceOffering = {
  id: string;
  slug: string;
  name: string;
  short_desc: string;
  icon_key: string | null;
  overview: string;
  capabilities: string[];
  outcomes: string[];
  sort_order: number;
  published: boolean;
  cover_image_url?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type IndustrySector = {
  id: string;
  slug: string;
  name: string;
  short_desc: string;
  icon_key: string | null;
  overview: string;
  solutions: string[];
  outcomes: string[];
  sort_order: number;
  published: boolean;
  cover_image_url?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type InsightPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string | null;
  sort_order: number;
  published: boolean;
  cover_image_url?: string | null;
  published_at: string | null;
  created_at?: string;
  updated_at?: string;
};

export type Whitepaper = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  body: string;
  category: string | null;
  sort_order: number;
  published: boolean;
  cover_image_url?: string | null;
  pdf_url: string | null;
  published_at: string | null;
  created_at?: string;
  updated_at?: string;
};

export type ClientStory = {
  id: string;
  tag: string;
  title: string;
  description: string;
  /** @deprecated Prefer image_url; kept for older rows */
  icon_key: string;
  gradient_preset: string;
  /** Hero image (https URL or Storage); when set, shown instead of icon overlay */
  image_url: string | null;
  sort_order: number;
  published: boolean;
  read_more_path: string | null;
  created_at?: string;
  updated_at?: string;
};
