-- thedigitalwit: enquiries from the contact form (/contact).
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Needs 0002_blog.sql first (it reuses the blog editors as the people who can read enquiries).

create table if not exists public.agency_leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 120),
  email       text not null check (char_length(email) between 3 and 254 and email like '%_@_%.__%'),
  company     text not null check (char_length(company) between 1 and 160),
  website     text not null default '' check (char_length(website) <= 300),
  region      text not null default '' check (char_length(region) <= 40),
  services    text[] not null default '{}' check (cardinality(services) <= 10),
  budget      text not null default '' check (char_length(budget) <= 40),
  message     text not null check (char_length(message) between 1 and 5000),
  source      text not null default '' check (char_length(source) <= 300),
  status      text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at  timestamptz not null default now()
);

create index if not exists agency_leads_created_idx on public.agency_leads (created_at desc);

alter table public.agency_leads enable row level security;

-- Anyone can send an enquiry, but nobody outside the team can read, change or delete one.
drop policy if exists "Anyone can submit an enquiry" on public.agency_leads;
create policy "Anyone can submit an enquiry" on public.agency_leads
  for insert to anon, authenticated with check (status = 'new');

drop policy if exists "Editors read enquiries" on public.agency_leads;
create policy "Editors read enquiries" on public.agency_leads
  for select to authenticated using ((select public.is_blog_editor()));

drop policy if exists "Editors update enquiries" on public.agency_leads;
create policy "Editors update enquiries" on public.agency_leads
  for update to authenticated using ((select public.is_blog_editor())) with check ((select public.is_blog_editor()));

drop policy if exists "Editors delete enquiries" on public.agency_leads;
create policy "Editors delete enquiries" on public.agency_leads
  for delete to authenticated using ((select public.is_blog_editor()));
