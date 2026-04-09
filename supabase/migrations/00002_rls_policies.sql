-- SigCraft Row Level Security Policies

alter table public.users enable row level security;
alter table public.organizations enable row level security;
alter table public.org_members enable row level security;
alter table public.templates enable row level security;
alter table public.brand_kits enable row level security;
alter table public.signatures enable row level security;
alter table public.tracking_pixels enable row level security;
alter table public.tracking_events enable row level security;
alter table public.link_clicks enable row level security;

-- Templates: public read access (everyone can browse the catalog)
create policy "Templates are public" on public.templates
  for select using (true);

-- Users: read/update own data (matched via Clerk JWT sub claim)
create policy "Users can read own data" on public.users
  for select using (clerk_id = auth.jwt() ->> 'sub');

create policy "Users can update own data" on public.users
  for update using (clerk_id = auth.jwt() ->> 'sub');

-- Signatures: full CRUD on own signatures
create policy "Users can CRUD own signatures" on public.signatures
  for all using (user_id = (
    select id from public.users where clerk_id = auth.jwt() ->> 'sub'
  ));

-- Brand Kits: full CRUD on own brand kits
create policy "Users can CRUD own brand kits" on public.brand_kits
  for all using (user_id = (
    select id from public.users where clerk_id = auth.jwt() ->> 'sub'
  ));

-- Tracking: read own data only
create policy "Users can read own tracking pixels" on public.tracking_pixels
  for select using (user_id = (
    select id from public.users where clerk_id = auth.jwt() ->> 'sub'
  ));

create policy "Users can read own tracking events" on public.tracking_events
  for select using (pixel_id in (
    select id from public.tracking_pixels where user_id = (
      select id from public.users where clerk_id = auth.jwt() ->> 'sub'
    )
  ));

create policy "Users can read own link clicks" on public.link_clicks
  for select using (user_id = (
    select id from public.users where clerk_id = auth.jwt() ->> 'sub'
  ));

-- Note: service_role key bypasses RLS automatically (used in webhooks)
