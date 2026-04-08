-- Harlow Digital CMS — run in Supabase SQL Editor or via CLI
-- Tables: news_posts, highlight_posts, career_positions

create extension if not exists "pgcrypto";

-- ── news_posts ─────────────────────────────────────────
create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  body text not null default '',
  category text default 'News',
  published boolean not null default true,
  published_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists news_posts_slug_idx on public.news_posts (slug);
create index if not exists news_posts_published_idx on public.news_posts (published, published_at desc);

-- ── highlight_posts ────────────────────────────────────
create table if not exists public.highlight_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  body text not null default '',
  category text default 'Highlight',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists highlight_posts_slug_idx on public.highlight_posts (slug);

-- ── career_positions ───────────────────────────────────
create table if not exists public.career_positions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  department text,
  location text default 'Lusaka, Zambia',
  employment_type text default 'Full-time',
  body text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists career_positions_slug_idx on public.career_positions (slug);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists news_posts_updated on public.news_posts;
create trigger news_posts_updated before update on public.news_posts
  for each row execute function public.set_updated_at();

drop trigger if exists highlight_posts_updated on public.highlight_posts;
create trigger highlight_posts_updated before update on public.highlight_posts
  for each row execute function public.set_updated_at();

drop trigger if exists career_positions_updated on public.career_positions;
create trigger career_positions_updated before update on public.career_positions
  for each row execute function public.set_updated_at();

-- RLS
alter table public.news_posts enable row level security;
alter table public.highlight_posts enable row level security;
alter table public.career_positions enable row level security;

-- Public read (anon) — published rows only
create policy "news_public_read"
  on public.news_posts for select
  to anon, authenticated
  using (published = true);

create policy "highlights_public_read"
  on public.highlight_posts for select
  to anon, authenticated
  using (published = true);

create policy "careers_public_read"
  on public.career_positions for select
  to anon, authenticated
  using (published = true);

-- Authenticated users — full CRUD (CMS dashboard)
create policy "news_authenticated_all"
  on public.news_posts for all
  to authenticated
  using (true) with check (true);

create policy "highlights_authenticated_all"
  on public.highlight_posts for all
  to authenticated
  using (true) with check (true);

create policy "careers_authenticated_all"
  on public.career_positions for all
  to authenticated
  using (true) with check (true);

-- Seed data (optional — comment out if you prefer empty tables)
insert into public.news_posts (slug, title, excerpt, body, category, published_at)
values
  (
    'harlow-launches-managed-it-lusaka',
    'Harlow Digital launches full managed IT services for Lusaka corporates',
    'New service tier provides 24/7 monitoring, helpdesk, and proactive infrastructure management.',
    E'Organizations across Lusaka can now outsource their entire technology operation to a single trusted partner under one monthly retainer.\n\nThe programme includes 24/7 monitoring, a dedicated helpdesk, patch management, backup and disaster recovery planning, and quarterly strategic reviews with your leadership team.\n\nContact us to schedule a discovery call and receive a tailored scope for your organization.',
    'Company',
    '2026-03-01'
  ),
  (
    'cybersecurity-audit-smes-k25000',
    'New cybersecurity audit package now available for SMEs from K25,000',
    'Affordable, comprehensive security assessments designed specifically for small and medium businesses.',
    E'We are introducing a fixed-price cybersecurity audit package for SMEs starting at K25,000. The engagement includes vulnerability scanning, penetration testing aligned to your risk profile, and a prioritized remediation report you can act on immediately.\n\nMost breaches target organizations that believed they were too small to be noticed. This package is designed to close that gap without enterprise pricing.',
    'Cybersecurity',
    '2026-02-15'
  ),
  (
    'partnerships-institutions-digital-adoption',
    'Harlow Digital partners with institutions to accelerate digital adoption',
    'Strategic partnerships aim to bring enterprise-grade technology to more Zambian organizations.',
    E'We are working with schools, clinics, and public-sector bodies to accelerate responsible digital adoption. Eligible institutions can access discounted transformation roadmaps, implementation support, and training for staff.\n\nIf you represent an institution that wants to modernize operations while managing budget constraints, our partnerships team would like to hear from you.',
    'Partnerships',
    '2026-02-01'
  )
on conflict (slug) do nothing;

insert into public.highlight_posts (slug, title, description, body, category, sort_order)
values
  (
    'zambian-business-websites-that-work',
    'Why every Zambian business needs a website that actually works',
    'Having a website and having a website that converts customers are two completely different things.',
    E'A brochure site that nobody finds is not an asset—it is a cost. We break down what separates sites that generate leads from those that sit unused, including performance, trust signals, mobile experience, and local SEO for Zambian search behavior.',
    'Web Development',
    1
  ),
  (
    'cybersecurity-threat-unprepared',
    'The cybersecurity threat most businesses are completely unprepared for',
    '80% of cyberattacks target small and medium businesses. Most never recover.',
    E'Attackers automate scans against thousands of small networks. The breach that matters is rarely sophisticated—it is the unpatched server or reused password. We outline the controls that matter most for SMEs in our region and how to phase investment realistically.',
    'Cybersecurity',
    2
  ),
  (
    'ai-competitive-business-africa',
    'How AI is changing what it means to run a competitive business in Africa',
    'The organizations that move first on AI will not just work faster—they will operate in a different league.',
    E'From customer service copilots to automated reporting and predictive maintenance, AI is shifting the baseline for operational excellence. We discuss pragmatic first steps that do not require a massive data science team.',
    'AI & Automation',
    3
  )
on conflict (slug) do nothing;

insert into public.career_positions (slug, title, department, location, employment_type, body)
values
  (
    'senior-full-stack-developer',
    'Senior Full-Stack Developer',
    'Engineering',
    'Lusaka, Zambia',
    'Full-time',
    E'We are looking for an experienced developer comfortable owning features end-to-end: React/TypeScript on the front end, APIs and databases on the back end, and production operations.\n\nYou will work directly with clients across industries and help shape our internal platform standards.\n\nRequirements: 5+ years professional experience, strong TypeScript, experience with cloud deployments, and excellent written English.'
  ),
  (
    'cybersecurity-consultant',
    'Cybersecurity Consultant',
    'Security',
    'Lusaka, Zambia (hybrid)',
    'Full-time',
    E'Join our security practice to deliver assessments, architecture reviews, and remediation guidance for enterprises and regulated institutions.\n\nIdeal candidates bring certifications such as CISSP, CEH, or equivalent experience, and can communicate risk clearly to non-technical stakeholders.'
  )
on conflict (slug) do nothing;

-- ── cover_image_url columns ─────────────────────────────
alter table public.news_posts
  add column if not exists cover_image_url text;

alter table public.highlight_posts
  add column if not exists cover_image_url text;

-- ── Storage buckets for CMS images ──────────────────────
insert into storage.buckets (id, name, public)
values
  ('news-images',      'news-images',      true),
  ('highlight-images', 'highlight-images', true)
on conflict (id) do nothing;

-- Public read policies
create policy "Public read news-images"
  on storage.objects for select
  using (bucket_id = 'news-images');

create policy "Authenticated upload news-images"
  on storage.objects for insert
  with check (bucket_id = 'news-images' and auth.role() = 'authenticated');

create policy "Authenticated delete news-images"
  on storage.objects for delete
  using (bucket_id = 'news-images' and auth.role() = 'authenticated');

create policy "Public read highlight-images"
  on storage.objects for select
  using (bucket_id = 'highlight-images');

create policy "Authenticated upload highlight-images"
  on storage.objects for insert
  with check (bucket_id = 'highlight-images' and auth.role() = 'authenticated');

create policy "Authenticated delete highlight-images"
  on storage.objects for delete
  using (bucket_id = 'highlight-images' and auth.role() = 'authenticated');
