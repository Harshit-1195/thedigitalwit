-- thedigitalwit: only the owner account can use the blog CMS and read enquiries.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run. Safe to run twice.

-- Remove any other editor accounts.
delete from public.blog_editors
  where user_id not in (select id from auth.users where lower(email) = 'dabhiharshit11@gmail.com');

-- Make sure the owner is an editor.
insert into public.blog_editors (user_id)
  select id from auth.users where lower(email) = 'dabhiharshit11@gmail.com'
  on conflict do nothing;

-- The editor check now also requires the owner's email, so adding a row to blog_editors
-- for any other account grants nothing. Every blog, image and enquiry policy uses this check.
create or replace function public.is_blog_editor() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.blog_editors e
    join auth.users u on u.id = e.user_id
    where e.user_id = (select auth.uid())
      and lower(u.email) = 'dabhiharshit11@gmail.com'
  );
$$;

revoke all on function public.is_blog_editor() from public;
grant execute on function public.is_blog_editor() to anon, authenticated;
