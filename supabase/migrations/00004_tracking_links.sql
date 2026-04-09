-- Tracked links: maps short IDs to original URLs for click tracking
create table public.tracked_links (
  id uuid primary key default uuid_generate_v4(),
  signature_id uuid not null references public.signatures(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  original_url text not null,
  created_at timestamptz not null default now()
);

create index idx_tracked_links_signature on public.tracked_links(signature_id);

-- RLS
alter table public.tracked_links enable row level security;

create policy "Users can read own tracked links" on public.tracked_links
  for select using (user_id = (
    select id from public.users where clerk_id = auth.jwt() ->> 'sub'
  ));

-- Add blocks_json and layout_mode to signatures for drag-and-drop builder
alter table public.signatures
  add column if not exists blocks_json jsonb,
  add column if not exists layout_mode text default 'two-column';
