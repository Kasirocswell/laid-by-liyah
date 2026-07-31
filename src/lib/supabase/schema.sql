-- ============================================================================
-- Laid by Liyah — Supabase schema
-- Run this in the Supabase SQL editor when going live. Auth users come from
-- Supabase Auth (auth.users); this adds the client profile + appointments.
-- ============================================================================

-- Client profile, 1:1 with an auth user.
create table if not exists public.clients (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  created_at timestamptz not null default now()
);

-- Appointments belong to a client.
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  service_id text not null,               -- matches ids in src/lib/services.ts
  start_at timestamptz not null,
  status text not null default 'pending_deposit'
    check (status in ('pending_deposit','confirmed','completed','cancelled')),
  travel boolean not null default false,
  notes text,
  deposit_paid numeric not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists appointments_client_id_idx on public.appointments (client_id);
create index if not exists appointments_start_at_idx on public.appointments (start_at);

-- Row Level Security: clients can only see/modify their own rows.
alter table public.clients enable row level security;
alter table public.appointments enable row level security;

create policy "clients read own" on public.clients
  for select using (auth.uid() = id);
create policy "clients upsert own" on public.clients
  for insert with check (auth.uid() = id);
create policy "clients update own" on public.clients
  for update using (auth.uid() = id);

create policy "appts read own" on public.appointments
  for select using (auth.uid() = client_id);
create policy "appts insert own" on public.appointments
  for insert with check (auth.uid() = client_id);
create policy "appts update own" on public.appointments
  for update using (auth.uid() = client_id);

-- Auto-create a client profile row when a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.clients (id, full_name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
