-- thedigitalwit: phone number on contact-form enquiries.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run. Safe to run twice.
alter table public.agency_leads
  add column if not exists phone text not null default '' check (char_length(phone) <= 40);
