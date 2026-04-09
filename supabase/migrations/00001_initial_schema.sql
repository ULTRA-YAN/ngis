-- SigCraft Initial Schema
-- Run this in the Supabase SQL Editor after creating your project

create extension if not exists "uuid-ossp";

-- ─── Users (synced from Clerk) ──────────────────────────────────────────────

create table public.users (
  id uuid primary key default uuid_generate_v4(),
  clerk_id text unique not null,
  email text not null,
  name text,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'teams', 'nonprofit', 'student')),
  stripe_customer_id text unique,
  stripe_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_users_clerk_id on public.users(clerk_id);
create index idx_users_email on public.users(email);
create index idx_users_stripe_customer_id on public.users(stripe_customer_id);

-- ─── Organizations ──────────────────────────────────────────────────────────

create table public.organizations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid not null references public.users(id) on delete cascade,
  plan text not null default 'teams' check (plan in ('teams', 'nonprofit')),
  max_users int not null default 10,
  stripe_customer_id text unique,
  stripe_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─── Org Members ────────────────────────────────────────────────────────────

create table public.org_members (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now(),
  unique(org_id, user_id)
);

create index idx_org_members_user on public.org_members(user_id);
create index idx_org_members_org on public.org_members(org_id);

-- ─── Templates ──────────────────────────────────────────────────────────────

create table public.templates (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  category text not null default 'general',
  mjml_template text not null,
  preview_url text,
  is_premium boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ─── Brand Kits ─────────────────────────────────────────────────────────────

create table public.brand_kits (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  org_id uuid references public.organizations(id) on delete cascade,
  name text not null default 'Default',
  colors_json jsonb not null default '{}',
  fonts_json jsonb not null default '{}',
  logo_url text,
  social_links_json jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_brand_kits_user on public.brand_kits(user_id);

-- ─── Signatures ─────────────────────────────────────────────────────────────

create table public.signatures (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  org_id uuid references public.organizations(id) on delete cascade,
  name text not null default 'Untitled Signature',
  template_id uuid references public.templates(id),
  data_json jsonb not null default '{}',
  mjml text,
  compiled_html text,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_signatures_user on public.signatures(user_id);
create index idx_signatures_org on public.signatures(org_id);

-- ─── Tracking Pixels ────────────────────────────────────────────────────────

create table public.tracking_pixels (
  id uuid primary key default uuid_generate_v4(),
  signature_id uuid not null references public.signatures(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  pixel_url text not null,
  created_at timestamptz not null default now()
);

create index idx_tracking_pixels_signature on public.tracking_pixels(signature_id);

-- ─── Tracking Events ────────────────────────────────────────────────────────

create table public.tracking_events (
  id uuid primary key default uuid_generate_v4(),
  pixel_id uuid not null references public.tracking_pixels(id) on delete cascade,
  event_type text not null default 'open' check (event_type in ('open', 'click')),
  recipient_hash text,
  ip_country text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index idx_tracking_events_pixel on public.tracking_events(pixel_id);
create index idx_tracking_events_created on public.tracking_events(created_at);

-- ─── Link Clicks ────────────────────────────────────────────────────────────

create table public.link_clicks (
  id uuid primary key default uuid_generate_v4(),
  signature_id uuid not null references public.signatures(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  original_url text not null,
  recipient_hash text,
  created_at timestamptz not null default now()
);

create index idx_link_clicks_signature on public.link_clicks(signature_id);

-- ─── Updated At Trigger ─────────────────────────────────────────────────────

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at before update on public.users
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.organizations
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.brand_kits
  for each row execute function public.handle_updated_at();
create trigger set_updated_at before update on public.signatures
  for each row execute function public.handle_updated_at();
