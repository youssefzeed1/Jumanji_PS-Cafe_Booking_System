-- Jumanji PS & Cafe — initial schema
-- Enums

create type room_type as enum ('standard', 'vip', 'streaming');
create type booking_status as enum ('pending', 'confirmed', 'cancelled', 'completed', 'no_show');
create type user_role as enum ('customer', 'staff', 'admin');

-- Profiles (1:1 with auth.users)

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role user_role not null default 'customer',
  preferred_locale text not null default 'en' check (preferred_locale in ('en', 'ar')),
  created_at timestamptz not null default now()
);

-- Rooms

create table rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  room_type room_type not null default 'standard',
  capacity integer not null default 4,
  hourly_rate numeric(10,2) not null,
  console_count integer not null default 1,
  description text,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Bookings

create table bookings (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status booking_status not null default 'pending',
  total_price numeric(10,2) not null,
  guest_count integer not null default 1,
  notes text,
  created_at timestamptz not null default now(),
  constraint valid_time_range check (ends_at > starts_at)
);

create index bookings_room_time_idx on bookings (room_id, starts_at, ends_at);
create index bookings_user_idx on bookings (user_id);

-- Auto-create a profile row whenever a new auth user signs up

create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer set search_path = public;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Row Level Security

alter table profiles enable row level security;
alter table rooms enable row level security;
alter table bookings enable row level security;

-- Profiles: users read/update their own row; admins read all
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

create policy "Admins can view all profiles"
  on profiles for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Rooms: publicly readable when active; only admins can write
create policy "Anyone can view active rooms"
  on rooms for select using (is_active = true);

create policy "Admins can manage rooms"
  on rooms for all using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Bookings: users manage their own; staff/admins see all
create policy "Users can view own bookings"
  on bookings for select using (auth.uid() = user_id);

create policy "Users can create own bookings"
  on bookings for insert with check (auth.uid() = user_id);

create policy "Users can cancel own bookings"
  on bookings for update using (auth.uid() = user_id);

create policy "Staff can view all bookings"
  on bookings for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('admin', 'staff'))
  );

create policy "Staff can manage all bookings"
  on bookings for all using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('admin', 'staff'))
  );
