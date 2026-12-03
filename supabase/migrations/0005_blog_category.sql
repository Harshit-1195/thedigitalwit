-- thedigitalwit: blog categories and stored reading time.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run. Safe to run twice.
alter table public.blog_posts
  add column if not exists category text not null default ''
    check (category in ('', 'services', 'targeting', 'measurement', 'case-studies', 'industry-news')),
  add column if not exists reading_minutes integer not null default 1
    check (reading_minutes between 1 and 120);

create index if not exists blog_posts_category_idx on public.blog_posts (category, published_at desc);
