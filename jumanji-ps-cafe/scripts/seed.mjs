// Seeds room data directly against your hosted Supabase project.
// Works without the Supabase CLI — useful since `supabase db reset` only
// resets a local Docker instance, not a remote hosted project.
//
// Usage:
//   node --env-file=.env.local scripts/seed.mjs
//
// Requires SUPABASE_SERVICE_ROLE_KEY (server-only — never run this in
// the browser or commit the key to a public repo).

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
      "Run with: node --env-file=.env.local scripts/seed.mjs"
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const rooms = [
  {
    name: "Standard Room",
    room_type: "standard",
    capacity: 4,
    hourly_rate: 80.0,
    console_count: 1,
    description: "Comfortable seating, PS5 console, and a solid library of the latest titles.",
    is_active: true,
  },
  {
    name: "VIP Room",
    room_type: "vip",
    capacity: 6,
    hourly_rate: 150.0,
    console_count: 2,
    description: "Private room, premium seating, ambient RGB lighting, dedicated table service.",
    is_active: true,
  },
  {
    name: "Streaming Room",
    room_type: "streaming",
    capacity: 3,
    hourly_rate: 120.0,
    console_count: 1,
    description: "Capture card, ring light, and a clean backdrop for streaming or recording.",
    is_active: true,
  },
];

async function seed() {
  console.log(`Seeding rooms at ${url} ...`);

  const { data, error } = await supabase
    .from("rooms")
    .upsert(rooms, { onConflict: "name" })
    .select("id, name");

  if (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }

  console.log(`Seeded ${data.length} rooms:`);
  data.forEach((r) => console.log(`  - ${r.name} (${r.id})`));
}

seed();
