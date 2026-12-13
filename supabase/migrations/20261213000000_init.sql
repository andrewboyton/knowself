-- Knowself / Self: initial schema
-- Row Level Security on every table. Users can only see and change their own rows.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Profiles (one per auth user). No real names, phone numbers or dates of birth.
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  alias text,
  life_stage text check (life_stage in ('education', 'starting_career', 'working_professional', 'prefer_not_to_say')),
  motivations text[] not null default '{}',
  age_confirmed_at timestamptz,
  onboarding_step int not null default 3,
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "profiles: read own" on public.profiles for select using (auth.uid() = id);
create policy "profiles: update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Create a profile automatically when someone signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, age_confirmed_at)
  values (
    new.id,
    case when (new.raw_user_meta_data ->> 'age_confirmed') = 'true' then now() else null end
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Consents: append-only audit trail (UK GDPR). A change is a new row.
-- ---------------------------------------------------------------------------
create table public.consents (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null check (type in ('research', 'org_sharing', 'newsletter', 'terms')),
  granted boolean not null,
  policy_version text not null default '2026-12',
  created_at timestamptz not null default now()
);
alter table public.consents enable row level security;

create policy "consents: read own" on public.consents for select using (auth.uid() = user_id);
create policy "consents: insert own" on public.consents for insert with check (auth.uid() = user_id);
-- No update or delete policies: rows are immutable.

create view public.current_consents with (security_invoker = true) as
  select distinct on (user_id, type) user_id, type, granted, policy_version, created_at
  from public.consents
  order by user_id, type, created_at desc;

-- ---------------------------------------------------------------------------
-- Organisations and memberships
-- ---------------------------------------------------------------------------
create table public.organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  strapline text,
  logo_url text,
  banner_url text,
  join_code text not null unique,
  created_at timestamptz not null default now()
);
alter table public.organisations enable row level security;
-- No direct select: members read their organisations through the membership join below.

create table public.organisation_memberships (
  user_id uuid not null references auth.users (id) on delete cascade,
  organisation_id uuid not null references public.organisations (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (user_id, organisation_id)
);
alter table public.organisation_memberships enable row level security;

create policy "memberships: read own" on public.organisation_memberships for select using (auth.uid() = user_id);
create policy "memberships: delete own" on public.organisation_memberships for delete using (auth.uid() = user_id);

create policy "organisations: members can read" on public.organisations for select using (
  exists (
    select 1 from public.organisation_memberships m
    where m.organisation_id = organisations.id and m.user_id = auth.uid()
  )
);

-- Look up an organisation by its code without exposing the table.
create or replace function public.preview_organisation(code text)
returns table (id uuid, name text, strapline text, logo_url text)
language sql
security definer set search_path = public
stable
as $$
  select o.id, o.name, o.strapline, o.logo_url
  from public.organisations o
  where upper(o.join_code) = upper(trim(code))
  limit 1;
$$;

create or replace function public.join_organisation(code text)
returns uuid
language plpgsql
security definer set search_path = public
as $$
declare
  org_id uuid;
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  select o.id into org_id from public.organisations o where upper(o.join_code) = upper(trim(code));
  if org_id is null then
    raise exception 'invalid code';
  end if;
  insert into public.organisation_memberships (user_id, organisation_id)
  values (auth.uid(), org_id)
  on conflict do nothing;
  return org_id;
end;
$$;

revoke all on function public.preview_organisation(text) from public;
revoke all on function public.join_organisation(text) from public;
grant execute on function public.preview_organisation(text) to authenticated;
grant execute on function public.join_organisation(text) to authenticated;

-- ---------------------------------------------------------------------------
-- Apps (catalogue) and the apps each user has switched on
-- ---------------------------------------------------------------------------
create table public.apps (
  slug text primary key,
  name text not null,
  description text not null,
  colour text not null,
  status text not null check (status in ('live', 'coming_soon')),
  default_on boolean not null default false,
  sort_order int not null default 0
);
alter table public.apps enable row level security;
create policy "apps: signed-in read" on public.apps for select to authenticated using (true);

create table public.user_apps (
  user_id uuid not null references auth.users (id) on delete cascade,
  app_slug text not null references public.apps (slug) on delete cascade,
  enabled boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, app_slug)
);
alter table public.user_apps enable row level security;
create policy "user_apps: read own" on public.user_apps for select using (auth.uid() = user_id);
create policy "user_apps: insert own" on public.user_apps for insert with check (
  auth.uid() = user_id
  and exists (select 1 from public.apps a where a.slug = app_slug and a.status = 'live')
);
create policy "user_apps: update own" on public.user_apps for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- News (dashboard channel)
-- ---------------------------------------------------------------------------
create table public.news_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text not null,
  image_url text,
  url text,
  organisation_id uuid references public.organisations (id) on delete cascade,
  published_at timestamptz not null default now()
);
alter table public.news_items enable row level security;
create policy "news: signed-in read general or own org" on public.news_items for select to authenticated using (
  organisation_id is null
  or exists (
    select 1 from public.organisation_memberships m
    where m.organisation_id = news_items.organisation_id and m.user_id = auth.uid()
  )
);

-- ---------------------------------------------------------------------------
-- Website "register interest" sign-ups (knowself.co.uk). Insert-only for the public.
-- ---------------------------------------------------------------------------
create table public.interest_signups (
  id bigint generated always as identity primary key,
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254),
  source text not null default 'website',
  consented_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create unique index interest_signups_email_key on public.interest_signups (lower(email));
alter table public.interest_signups enable row level security;
create policy "interest: anyone can register" on public.interest_signups for insert to anon, authenticated with check (true);
-- No select policy: sign-ups are only readable with the service role (dashboard).

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger user_apps_touch before update on public.user_apps for each row execute function public.touch_updated_at();
