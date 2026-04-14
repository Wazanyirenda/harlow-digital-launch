import { getSupabase } from "@/lib/supabase";
import type {
  CareerPosition,
  ClientStory,
  HighlightPost,
  IndustrySector,
  InsightPost,
  NewsPost,
  PartnerCompany,
  ServiceOffering,
  Whitepaper,
} from "@/types/cms";

function mapNews(row: Record<string, unknown>): NewsPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: row.excerpt != null ? String(row.excerpt) : null,
    body: String(row.body ?? ""),
    category: row.category != null ? String(row.category) : null,
    published: Boolean(row.published),
    published_at: row.published_at != null ? String(row.published_at) : null,
    cover_image_url: row.cover_image_url != null ? String(row.cover_image_url) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapHighlight(row: Record<string, unknown>): HighlightPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    description: row.description != null ? String(row.description) : null,
    body: String(row.body ?? ""),
    category: row.category != null ? String(row.category) : null,
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    cover_image_url: row.cover_image_url != null ? String(row.cover_image_url) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapInsight(row: Record<string, unknown>): InsightPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: row.excerpt != null ? String(row.excerpt) : null,
    body: String(row.body ?? ""),
    category: row.category != null ? String(row.category) : null,
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    cover_image_url: row.cover_image_url != null ? String(row.cover_image_url) : null,
    published_at: row.published_at != null ? String(row.published_at) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapWhitepaper(row: Record<string, unknown>): Whitepaper {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    summary: row.summary != null ? String(row.summary) : null,
    body: String(row.body ?? ""),
    category: row.category != null ? String(row.category) : null,
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    cover_image_url: row.cover_image_url != null ? String(row.cover_image_url) : null,
    pdf_url: row.pdf_url != null ? String(row.pdf_url) : null,
    published_at: row.published_at != null ? String(row.published_at) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapClientStory(row: Record<string, unknown>): ClientStory {
  return {
    id: String(row.id),
    tag: String(row.tag ?? ""),
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    icon_key: String(row.icon_key ?? "lightning"),
    gradient_preset: String(row.gradient_preset ?? "navy"),
    image_url: row.image_url != null ? String(row.image_url) : null,
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    read_more_path: row.read_more_path != null ? String(row.read_more_path) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapCareer(row: Record<string, unknown>): CareerPosition {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    department: row.department != null ? String(row.department) : null,
    location: row.location != null ? String(row.location) : null,
    employment_type: row.employment_type != null ? String(row.employment_type) : null,
    body: String(row.body ?? ""),
    published: Boolean(row.published),
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapPartner(row: Record<string, unknown>): PartnerCompany {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    logo_url: row.logo_url != null ? String(row.logo_url) : null,
    website_url: row.website_url != null ? String(row.website_url) : null,
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item)).filter(Boolean);
}

function mapService(row: Record<string, unknown>): ServiceOffering {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    short_desc: String(row.short_desc ?? ""),
    icon_key: row.icon_key != null ? String(row.icon_key) : null,
    overview: String(row.overview ?? ""),
    capabilities: mapStringArray(row.capabilities),
    outcomes: mapStringArray(row.outcomes),
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    cover_image_url: row.cover_image_url != null ? String(row.cover_image_url) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

function mapIndustry(row: Record<string, unknown>): IndustrySector {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    short_desc: String(row.short_desc ?? ""),
    icon_key: row.icon_key != null ? String(row.icon_key) : null,
    overview: String(row.overview ?? ""),
    solutions: mapStringArray(row.solutions),
    outcomes: mapStringArray(row.outcomes),
    sort_order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    cover_image_url: row.cover_image_url != null ? String(row.cover_image_url) : null,
    created_at: row.created_at != null ? String(row.created_at) : undefined,
    updated_at: row.updated_at != null ? String(row.updated_at) : undefined,
  };
}

export async function listNewsPosts(limit?: number): Promise<NewsPost[]> {
  const sb = getSupabase();
  if (!sb) return [];

  let q = sb
    .from("news_posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error || !data?.length) return [];
  return data.map((r) => mapNews(r as Record<string, unknown>));
}

export async function getNewsBySlug(slug: string): Promise<NewsPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("news_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapNews(data as Record<string, unknown>);
}

/** Admin: all rows including drafts */
export async function listNewsPostsAdmin(): Promise<NewsPost[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("news_posts")
    .select("*")
    .order("published_at", { ascending: false });
  if (error || !data) return [];
  return data.map((r) => mapNews(r as Record<string, unknown>));
}

export async function getNewsPostById(id: string): Promise<NewsPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("news_posts").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapNews(data as Record<string, unknown>);
}

export async function getHighlightById(id: string): Promise<HighlightPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("highlight_posts").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapHighlight(data as Record<string, unknown>);
}

export async function getCareerById(id: string): Promise<CareerPosition | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("career_positions").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapCareer(data as Record<string, unknown>);
}

export async function listHighlightPosts(): Promise<HighlightPost[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("highlight_posts")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  if (error || !data?.length) return [];
  return data.map((r) => mapHighlight(r as Record<string, unknown>));
}

export async function getHighlightBySlug(slug: string): Promise<HighlightPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("highlight_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapHighlight(data as Record<string, unknown>);
}

export async function listHighlightPostsAdmin(): Promise<HighlightPost[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("highlight_posts")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data.map((r) => mapHighlight(r as Record<string, unknown>));
}

export async function listCareers(): Promise<CareerPosition[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("career_positions")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error || !data?.length) return [];
  return data.map((r) => mapCareer(r as Record<string, unknown>));
}

export async function getCareerBySlug(slug: string): Promise<CareerPosition | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("career_positions")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapCareer(data as Record<string, unknown>);
}

export async function listCareersAdmin(): Promise<CareerPosition[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from("career_positions").select("*").order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((r) => mapCareer(r as Record<string, unknown>));
}

export async function listPartners(): Promise<PartnerCompany[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("partner_companies")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((r) => mapPartner(r as Record<string, unknown>));
}

export async function listPartnersAdmin(): Promise<PartnerCompany[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("partner_companies")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((r) => mapPartner(r as Record<string, unknown>));
}

export async function getPartnerById(id: string): Promise<PartnerCompany | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("partner_companies")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return null;
  return mapPartner(data as Record<string, unknown>);
}

export async function listServices(): Promise<ServiceOffering[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("service_offerings")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error || !data?.length) return [];
  return data.map((r) => mapService(r as Record<string, unknown>));
}

export async function getServiceBySlug(slug: string): Promise<ServiceOffering | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("service_offerings")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapService(data as Record<string, unknown>);
}

export async function listServicesAdmin(): Promise<ServiceOffering[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("service_offerings")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((r) => mapService(r as Record<string, unknown>));
}

export async function getServiceById(id: string): Promise<ServiceOffering | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("service_offerings").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapService(data as Record<string, unknown>);
}

export async function listIndustriesCms(): Promise<IndustrySector[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("industry_sectors")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error || !data?.length) return [];
  return data.map((r) => mapIndustry(r as Record<string, unknown>));
}

export async function getIndustryBySlug(slug: string): Promise<IndustrySector | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("industry_sectors")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapIndustry(data as Record<string, unknown>);
}

export async function listIndustriesAdmin(): Promise<IndustrySector[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("industry_sectors")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((r) => mapIndustry(r as Record<string, unknown>));
}

export async function getIndustryById(id: string): Promise<IndustrySector | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("industry_sectors").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapIndustry(data as Record<string, unknown>);
}

export async function listInsightPosts(limit?: number): Promise<InsightPost[]> {
  const sb = getSupabase();
  if (!sb) return [];
  let q = sb
    .from("insight_posts")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error || !data?.length) return [];
  return data.map((r) => mapInsight(r as Record<string, unknown>));
}

export async function getInsightBySlug(slug: string): Promise<InsightPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("insight_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapInsight(data as Record<string, unknown>);
}

export async function listInsightPostsAdmin(): Promise<InsightPost[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("insight_posts")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: true });
  if (error || !data) return [];
  return data.map((r) => mapInsight(r as Record<string, unknown>));
}

export async function getInsightById(id: string): Promise<InsightPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("insight_posts").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapInsight(data as Record<string, unknown>);
}

export async function listWhitepapers(limit?: number): Promise<Whitepaper[]> {
  const sb = getSupabase();
  if (!sb) return [];
  let q = sb
    .from("whitepapers")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error || !data?.length) return [];
  return data.map((r) => mapWhitepaper(r as Record<string, unknown>));
}

export async function getWhitepaperBySlug(slug: string): Promise<Whitepaper | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("whitepapers")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapWhitepaper(data as Record<string, unknown>);
}

export async function listWhitepapersAdmin(): Promise<Whitepaper[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("whitepapers")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: true });
  if (error || !data) return [];
  return data.map((r) => mapWhitepaper(r as Record<string, unknown>));
}

export async function getWhitepaperById(id: string): Promise<Whitepaper | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("whitepapers").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapWhitepaper(data as Record<string, unknown>);
}

export async function listClientStories(): Promise<ClientStory[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("client_stories")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  if (error || !data?.length) return [];
  return data.map((r) => mapClientStory(r as Record<string, unknown>));
}

export async function listClientStoriesAdmin(): Promise<ClientStory[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from("client_stories").select("*").order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data.map((r) => mapClientStory(r as Record<string, unknown>));
}

export async function getClientStoryById(id: string): Promise<ClientStory | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("client_stories").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return mapClientStory(data as Record<string, unknown>);
}

export { isSupabaseConfigured } from "@/lib/supabase";
