begin;

create table if not exists public.bootcamp_registrations_2026 (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  registration_type text not null check (registration_type in ('individual', 'duo', 'team')),
  participants jsonb not null,
  referral_source text not null check (referral_source in ('Instagram', 'LinkedIn', 'Friends', 'Others')),
  social_proof_url text,
  expected_payment_idr integer not null check (expected_payment_idr > 0),
  payment_proof_path text not null unique,
  refund_bank text not null,
  refund_account_number text not null check (refund_account_number ~ '^[0-9]{1,32}$'),
  constraint bootcamp_2026_participant_count check (
    case when jsonb_typeof(participants) = 'array' then
      jsonb_array_length(participants) = case registration_type
        when 'individual' then 1 when 'duo' then 2 when 'team' then 6 else 0 end
    else false end
  )
);

create index if not exists bootcamp_2026_submitted_at_idx
  on public.bootcamp_registrations_2026 (submitted_at desc, id desc);

alter table public.bootcamp_registrations_2026 enable row level security;
revoke all on public.bootcamp_registrations_2026 from public, anon, authenticated;
grant select, insert on public.bootcamp_registrations_2026 to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bootcamp-payment-proofs-2026', 'bootcamp-payment-proofs-2026', false, 512000, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Keep proofs inaccessible to client roles even if another bucket uses a broad policy.
drop policy if exists "Bootcamp 2026 proofs are server-only" on storage.objects;
create policy "Bootcamp 2026 proofs are server-only"
  on storage.objects as restrictive for all to anon, authenticated
  using (bucket_id <> 'bootcamp-payment-proofs-2026')
  with check (bucket_id <> 'bootcamp-payment-proofs-2026');

commit;
