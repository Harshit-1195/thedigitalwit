-- thedigitalwit: blog CMS (posts, editors, image storage).
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Before running: sign in to the site once with the editor account below, so it exists in auth.users.

-- ------------------------------------------------------------------
-- Editors: the only accounts that can write posts or upload images.
-- Add another editor later with:
--   insert into public.blog_editors (user_id) select id from auth.users where email = 'someone@example.com';
-- ------------------------------------------------------------------
create table if not exists public.blog_editors (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

alter table public.blog_editors enable row level security;

drop policy if exists "Editors read own row" on public.blog_editors;
create policy "Editors read own row" on public.blog_editors
  for select to authenticated using ((select auth.uid()) = user_id);

create or replace function public.is_blog_editor() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.blog_editors where user_id = (select auth.uid()));
$$;

revoke all on function public.is_blog_editor() from public;
grant execute on function public.is_blog_editor() to anon, authenticated;

insert into public.blog_editors (user_id)
  select id from auth.users where email = 'dabhiharshit11@gmail.com'
  on conflict do nothing;

-- ------------------------------------------------------------------
-- Posts. Body is Markdown. Readers see only published posts whose publish time has passed;
-- editors see and change everything.
-- ------------------------------------------------------------------
create table if not exists public.blog_posts (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  title            text not null check (char_length(title) between 1 and 150),
  seo_title        text check (seo_title is null or char_length(seo_title) between 1 and 80),
  description      text not null default '' check (char_length(description) <= 300),
  body             text not null default '' check (char_length(body) <= 200000),
  tags             text[] not null default '{}' check (cardinality(tags) <= 8),
  cover_image_url  text check (cover_image_url is null or cover_image_url like 'https://%'),
  cover_image_alt  text not null default '' check (char_length(cover_image_alt) <= 250),
  author_name      text not null default '' check (char_length(author_name) <= 80),
  author_role      text not null default '' check (char_length(author_role) <= 120),
  author_bio       text not null default '' check (char_length(author_bio) <= 600),
  author_url       text check (author_url is null or author_url like 'https://%'),
  status           text not null default 'draft' check (status in ('draft', 'published')),
  noindex          boolean not null default false,
  published_at     timestamptz,
  -- Set only for substantial revisions; shown to readers as "Updated" and used as dateModified.
  modified_at      timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint blog_posts_published_has_date check (status = 'draft' or published_at is not null)
);

create index if not exists blog_posts_live_idx on public.blog_posts (status, published_at desc);

create or replace function public.blog_posts_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch before update on public.blog_posts
  for each row execute function public.blog_posts_touch();

alter table public.blog_posts enable row level security;

drop policy if exists "Read published posts" on public.blog_posts;
create policy "Read published posts" on public.blog_posts
  for select to anon, authenticated using (status = 'published' and published_at <= now());

drop policy if exists "Editors read all posts" on public.blog_posts;
create policy "Editors read all posts" on public.blog_posts
  for select to authenticated using ((select public.is_blog_editor()));

drop policy if exists "Editors create posts" on public.blog_posts;
create policy "Editors create posts" on public.blog_posts
  for insert to authenticated with check ((select public.is_blog_editor()));

drop policy if exists "Editors update posts" on public.blog_posts;
create policy "Editors update posts" on public.blog_posts
  for update to authenticated using ((select public.is_blog_editor())) with check ((select public.is_blog_editor()));

drop policy if exists "Editors delete posts" on public.blog_posts;
create policy "Editors delete posts" on public.blog_posts
  for delete to authenticated using ((select public.is_blog_editor()));

-- ------------------------------------------------------------------
-- Images: public to read (they appear on public pages), editors only to upload or remove.
-- ------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('blog-images', 'blog-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'])
  on conflict (id) do nothing;

drop policy if exists "Editors upload blog images" on storage.objects;
create policy "Editors upload blog images" on storage.objects
  for insert to authenticated with check (bucket_id = 'blog-images' and (select public.is_blog_editor()));

drop policy if exists "Editors update blog images" on storage.objects;
create policy "Editors update blog images" on storage.objects
  for update to authenticated using (bucket_id = 'blog-images' and (select public.is_blog_editor()));

drop policy if exists "Editors delete blog images" on storage.objects;
create policy "Editors delete blog images" on storage.objects
  for delete to authenticated using (bucket_id = 'blog-images' and (select public.is_blog_editor()));

-- ------------------------------------------------------------------
-- Starter draft: open it in /admin/blog, add your author details, review and publish (or delete).
-- ------------------------------------------------------------------
insert into public.blog_posts (slug, title, description, tags, body)
values (
  'cpm-vs-vcpm',
  'CPM vs vCPM: what you are really paying for',
  'Why a cheap CPM can be an expensive impression, how to convert between CPM and vCPM, and when to buy on each.',
  array['Display', 'Pricing', 'Viewability'],
  $md$A CPM tells you what you paid for a thousand ads served. It says nothing about whether anyone could have seen them. That gap is what vCPM measures, and it often reverses which placement looks cheapest.

## The two formulas

**CPM** (cost per mille) is the price of 1,000 impressions served:

> CPM = cost ÷ impressions × 1,000

**vCPM** (viewable CPM) is the price of 1,000 impressions that were actually *viewable*:

> vCPM = cost ÷ viewable impressions × 1,000

Because viewable impressions are impressions multiplied by the viewability rate, the two are linked by one line:

> vCPM = CPM ÷ viewability rate

So a $4 CPM at 50% viewability is an $8 vCPM. You can run any of these with the [CPM calculator](/buy-side/calculators/cpm), the [vCPM calculator](/buy-side/calculators/vcpm) and the [viewability rate calculator](/buy-side/calculators/viewability-rate).

## What counts as "viewable"

The common industry baseline is the Media Rating Council (MRC) standard:

- **Display:** at least 50% of the ad's pixels on screen for at least one continuous second.
- **Video:** at least 50% of the pixels on screen for at least two continuous seconds.

That is a low bar on purpose. It confirms the ad *could* have been seen, not that it *was*. Many buyers and vendors use stricter thresholds on top, so always check which definition a report uses before comparing numbers across sources.

## The cheap CPM trap

Two placements, same $10,000 budget:

| | Placement A | Placement B |
|---|---|---|
| CPM | $3.00 | $5.00 |
| Impressions | 3,333,333 | 2,000,000 |
| Viewability | 40% | 75% |
| Viewable impressions | 1,333,333 | 1,500,000 |
| **vCPM** | **$7.50** | **$6.67** |

Placement A looks 40% cheaper on CPM, but B delivers more viewable impressions for the same money. Judge A on CPM alone and you would move budget the wrong way.

## When to buy on which

**Buy, or at least judge, on vCPM when:**

- The goal is awareness or reach, where an unseen ad has no value.
- You are comparing inventory with very different viewability, such as above-the-fold units against footer or sidebar placements.
- The platform supports viewable bidding. Google Ads, for example, offers viewable CPM bidding for Display campaigns, so you only pay for viewable impressions.

**CPM is still fine when:**

- Viewability is consistently high and similar across what you are comparing.
- You are optimising to a downstream outcome (CPA or ROAS). There the conversion already reflects whether the ad was seen, and the outcome metric is the one to manage.
- Viewability cannot be measured reliably for the format, as with some in-app and CTV inventory.

## Three things to keep in mind

1. **Viewable is not the same as attended.** An ad can meet the MRC standard while nobody looks at it. Treat viewability as a floor, not a proxy for attention.
2. **Filter invalid traffic first.** Bots can generate "viewable" impressions. Check your [IVT rate](/buy-side/calculators/ivt-rate) before trusting any viewability number.
3. **Measurement varies.** Different verification vendors can report different viewability for the same campaign. Compare like with like.

## The short version

CPM is what you paid; vCPM is what you paid for ads that had a chance to be seen. Divide your CPM by your viewability rate before deciding which placement is cheaper. The answer often changes.
$md$
)
on conflict (slug) do nothing;
