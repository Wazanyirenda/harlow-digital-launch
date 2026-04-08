-- Harlow Digital CMS (recent additions only)
-- Keep this file focused on partner logo CMS updates.

create extension if not exists "pgcrypto";

-- partner_companies table
create table if not exists public.partner_companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists partner_companies_sort_idx
  on public.partner_companies (published, sort_order asc, created_at desc);

-- shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists partner_companies_updated on public.partner_companies;
create trigger partner_companies_updated
before update on public.partner_companies
for each row execute function public.set_updated_at();

-- RLS for partners table
alter table public.partner_companies enable row level security;

drop policy if exists "partners_public_read" on public.partner_companies;
create policy "partners_public_read"
  on public.partner_companies for select
  to anon, authenticated
  using (published = true);

drop policy if exists "partners_authenticated_all" on public.partner_companies;
create policy "partners_authenticated_all"
  on public.partner_companies for all
  to authenticated
  using (true) with check (true);

-- Storage bucket for partner logos
insert into storage.buckets (id, name, public)
values ('partners-logos', 'partners-logos', true)
on conflict (id) do nothing;

-- Storage policies for partner logos
drop policy if exists "Public read partners-logos" on storage.objects;
create policy "Public read partners-logos"
  on storage.objects for select
  using (bucket_id = 'partners-logos');

drop policy if exists "Authenticated upload partners-logos" on storage.objects;
create policy "Authenticated upload partners-logos"
  on storage.objects for insert
  with check (bucket_id = 'partners-logos' and auth.role() = 'authenticated');

drop policy if exists "Authenticated delete partners-logos" on storage.objects;
create policy "Authenticated delete partners-logos"
  on storage.objects for delete
  using (bucket_id = 'partners-logos' and auth.role() = 'authenticated');
