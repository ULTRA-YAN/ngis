-- SigCraft Storage Buckets

insert into storage.buckets (id, name, public) values
  ('avatars', 'avatars', true),
  ('logos', 'logos', true),
  ('template-previews', 'template-previews', true);

-- Avatars: authenticated users can upload, anyone can view
create policy "Users can upload avatars" on storage.objects
  for insert with check (
    bucket_id = 'avatars' and
    auth.role() = 'authenticated'
  );

create policy "Anyone can view avatars" on storage.objects
  for select using (bucket_id = 'avatars');

-- Logos: authenticated users can upload, anyone can view
create policy "Users can upload logos" on storage.objects
  for insert with check (
    bucket_id = 'logos' and
    auth.role() = 'authenticated'
  );

create policy "Anyone can view logos" on storage.objects
  for select using (bucket_id = 'logos');

-- Template previews: public read only
create policy "Anyone can view template previews" on storage.objects
  for select using (bucket_id = 'template-previews');
