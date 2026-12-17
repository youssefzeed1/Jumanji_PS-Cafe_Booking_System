import type { Database } from "@/types/database";

type Room = Database["public"]["Tables"]["rooms"]["Row"];

/**
 * Fallback so the booking page renders something sensible before the
 * `rooms` table has been seeded in Supabase. Real data always takes
 * priority — see lib/booking/queries.ts.
 */
export const SEED_ROOMS: Room[] = [
  {
    id: "seed-standard",
    name: "Standard Room",
    room_type: "standard",
    capacity: 4,
    hourly_rate: 80,
    console_count: 1,
    description: "Comfortable seating, PS5 console, and a solid library of the latest titles.",
    image_url: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "seed-vip",
    name: "VIP Room",
    room_type: "vip",
    capacity: 6,
    hourly_rate: 150,
    console_count: 2,
    description: "Private room, premium seating, ambient RGB lighting, dedicated table service.",
    image_url: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "seed-streaming",
    name: "Streaming Room",
    room_type: "streaming",
    capacity: 3,
    hourly_rate: 120,
    console_count: 1,
    description: "Capture card, ring light, and a clean backdrop for streaming or recording.",
    image_url: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];
