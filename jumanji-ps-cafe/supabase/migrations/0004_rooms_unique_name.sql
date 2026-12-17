-- Backs the idempotent room upserts in supabase/seed.sql and scripts/seed.mjs.
alter table rooms add constraint rooms_name_key unique (name);
