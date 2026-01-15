-- Enable Extensions
create extension if not exists "uuid-ossp";

-- 1. Site Config Table
create table if not exists public.site_config (
  id uuid not null default uuid_generate_v4() primary key,
  config jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. News Table
create table if not exists public.news (
  id uuid not null default uuid_generate_v4() primary key,
  title text not null,
  content text not null,
  date timestamp with time zone not null,
  image_url text,
  attachment_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Gallery Table
create table if not exists public.gallery (
  id uuid not null default uuid_generate_v4() primary key,
  type text check (type in ('image', 'video')) not null,
  url text not null,
  caption text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Feedback Table
create table if not exists public.feedback (
  id uuid not null default uuid_generate_v4() primary key,
  name text not null,
  message text not null,
  date timestamp with time zone default timezone('utc'::text, now()) not null,
  read boolean default false
);

-- 5. Donations Table
create table if not exists public.donations (
  id uuid not null default uuid_generate_v4() primary key,
  donor_name text not null,
  gothram text,
  category text not null,
  amount numeric not null,
  date timestamp with time zone default timezone('utc'::text, now()) not null,
  pan text,
  email text,
  user_id uuid,
  transaction_id text,
  status text check (status in ('Verified', 'Pending')) default 'Pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Library Table
create table if not exists public.library (
  id uuid not null default uuid_generate_v4() primary key,
  type text check (type in ('audio', 'ebook')) not null,
  title text not null,
  url text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Sevas Table
create table if not exists public.sevas (
  id uuid not null default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price numeric not null,
  timing text,
  day text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Bookings Table
create table if not exists public.bookings (
  id uuid not null default uuid_generate_v4() primary key,
  date date not null,
  slot text not null,
  devotee_name text not null,
  mobile text not null,
  email text,
  user_id uuid,
  ticket_code text,
  status text check (status in ('Booked', 'Cancelled', 'Completed')) not null,
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. Inventory Table
create table if not exists public.inventory (
  id uuid not null default uuid_generate_v4() primary key,
  name text not null,
  category text not null,
  stock integer not null default 0,
  unit text not null,
  low_stock_threshold integer default 10,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. Temple Events Table
create table if not exists public.events (
  id uuid not null default uuid_generate_v4() primary key,
  title text not null,
  description text,
  start_date timestamp with time zone not null,
  end_date timestamp with time zone not null,
  type text,
  status text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. User Profiles Table
create table if not exists public.user_profiles (
  id uuid not null primary key,
  name text,
  phone text,
  role text check (role in ('Super Admin', 'Admin', 'Priest', 'Staff', 'Devotee')) default 'Devotee',
  last_active timestamp with time zone
);

-- 12. Accommodation Table
create table if not exists public.accommodation (
  id uuid not null default uuid_generate_v4() primary key,
  name text not null,
  type text not null,
  capacity integer not null,
  price_per_day numeric not null,
  status text check (status in ('Available', 'Occupied', 'Maintenance')) default 'Available',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.site_config enable row level security;
alter table public.news enable row level security;
alter table public.gallery enable row level security;
alter table public.feedback enable row level security;
alter table public.donations enable row level security;
alter table public.library enable row level security;
alter table public.sevas enable row level security;
alter table public.bookings enable row level security;
alter table public.inventory enable row level security;
alter table public.events enable row level security;
alter table public.user_profiles enable row level security;
alter table public.accommodation enable row level security;

-- Create ALL ACCESS policies for development (if not exists)
do $$
begin
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'site_config') then
    create policy "Allow all access" on public.site_config for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'news') then
    create policy "Allow all access" on public.news for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'gallery') then
    create policy "Allow all access" on public.gallery for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'feedback') then
    create policy "Allow all access" on public.feedback for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'donations') then
    create policy "Allow all access" on public.donations for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'library') then
    create policy "Allow all access" on public.library for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'sevas') then
    create policy "Allow all access" on public.sevas for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'bookings') then
    create policy "Allow all access" on public.bookings for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'inventory') then
    create policy "Allow all access" on public.inventory for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'events') then
    create policy "Allow all access" on public.events for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'user_profiles') then
    create policy "Allow all access" on public.user_profiles for all using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Allow all access' and tablename = 'accommodation') then
    create policy "Allow all access" on public.accommodation for all using (true) with check (true);
  end if;
end
$$;

-- Enable Realtime
begin;
  alter publication supabase_realtime add table public.site_config;
exception when duplicate_object then null; end;
begin;
  alter publication supabase_realtime add table public.news;
exception when duplicate_object then null; end;
begin;
  alter publication supabase_realtime add table public.donations;
exception when duplicate_object then null; end;
begin;
  alter publication supabase_realtime add table public.bookings;
exception when duplicate_object then null; end;
begin;
  alter publication supabase_realtime add table public.inventory;
exception when duplicate_object then null; end;
