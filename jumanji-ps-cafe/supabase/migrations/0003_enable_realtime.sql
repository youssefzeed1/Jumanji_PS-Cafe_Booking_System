-- Without this, postgres_changes subscriptions (used by
-- hooks/use-room-availability.ts for live availability) will connect but
-- never receive events — new tables aren't broadcast by default.

alter publication supabase_realtime add table bookings;

-- Keep full row data on updates/deletes so the client can diff old vs new
-- state (e.g. detect a cancellation) without an extra fetch.
alter table bookings replica identity full;
