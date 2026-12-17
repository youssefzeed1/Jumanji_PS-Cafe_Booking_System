-- Public availability read access
-- Lets anyone (including signed-out visitors) check whether a time slot
-- is taken, without exposing who booked it, notes, or price. Achieved
-- with a column-level grant (only room_id/starts_at/ends_at/status)
-- combined with a row policy that excludes cancelled bookings.

grant select (room_id, starts_at, ends_at, status) on bookings to anon, authenticated;

create policy "Anyone can view non-cancelled slot times"
  on bookings for select
  using (status != 'cancelled');
