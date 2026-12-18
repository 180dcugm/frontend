begin;

alter table public.bootcamp_registrations_2026
  add column if not exists confirmed_at timestamptz,
  add column if not exists confirmation_started_at timestamptz,
  add column if not exists confirmation_sent_emails text[] not null default '{}';

grant update (confirmed_at, confirmation_started_at, confirmation_sent_emails)
  on public.bootcamp_registrations_2026 to service_role;

commit;
