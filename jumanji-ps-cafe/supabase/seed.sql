-- Jumanji PS & Cafe — seed data
-- Safe to re-run: upserts on room name so it won't duplicate rows.
-- Requires migrations/0004_rooms_unique_name.sql to have run first.

insert into rooms (name, room_type, capacity, hourly_rate, console_count, description, is_active)
values
  ('Standard Room', 'standard', 4, 80.00, 1,
   'Comfortable seating, PS5 console, and a solid library of the latest titles.', true),
  ('VIP Room', 'vip', 6, 150.00, 2,
   'Private room, premium seating, ambient RGB lighting, dedicated table service.', true),
  ('Streaming Room', 'streaming', 3, 120.00, 1,
   'Capture card, ring light, and a clean backdrop for streaming or recording.', true)
on conflict (name) do update set
  room_type = excluded.room_type,
  capacity = excluded.capacity,
  hourly_rate = excluded.hourly_rate,
  console_count = excluded.console_count,
  description = excluded.description,
  is_active = excluded.is_active;

-- To promote your own account to admin after signing up through the app:
--   update profiles set role = 'admin' where id = '<your-auth-user-uuid>';
-- Find your UUID in Supabase Dashboard → Authentication → Users.
