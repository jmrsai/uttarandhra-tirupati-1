-- Create 'images' bucket if it doesn't exist
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- Enable RLS
alter table storage.objects enable row level security;

-- Policy: Allow public read access to all images
create policy "Give public access to images"
on storage.objects for select
using ( bucket_id = 'images' );

-- Policy: Allow authenticated users to upload images
create policy "Allow authenticated uploads"
on storage.objects for insert
with check ( bucket_id = 'images' and auth.role() = 'authenticated' );

-- Policy: Allow users to delete their own images (or all for admin - simplified here to auth users)
create policy "Allow authenticated delete"
on storage.objects for delete
using ( bucket_id = 'images' and auth.role() = 'authenticated' );
