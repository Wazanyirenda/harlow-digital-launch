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
