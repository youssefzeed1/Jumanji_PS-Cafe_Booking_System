import { createClient } from "@/lib/supabase/server";
import { SEED_ROOMS } from "@/lib/booking/seed-rooms";
import type { Database } from "@/types/database";

type Room = Database["public"]["Tables"]["rooms"]["Row"];
type Booking = Database["public"]["Tables"]["bookings"]["Row"];

/** All active rooms. Falls back to seed data if Supabase isn't reachable or unseeded yet. */
export async function getActiveRooms(): Promise<Room[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("rooms")
      .select("*")
      .eq("is_active", true)
      .order("hourly_rate", { ascending: true });

    if (error || !data || data.length === 0) return SEED_ROOMS;
    return data;
  } catch {
    return SEED_ROOMS;
  }
}

/** Non-cancelled bookings for a room within a date range, used to compute availability. */
export async function getRoomBookings(
  roomId: string,
  rangeStartISO: string,
  rangeEndISO: string
): Promise<Pick<Booking, "starts_at" | "ends_at">[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("bookings")
      .select("starts_at, ends_at")
      .eq("room_id", roomId)
      .neq("status", "cancelled")
      .lt("starts_at", rangeEndISO)
      .gt("ends_at", rangeStartISO);

    if (error || !data) return [];
    return data;
  } catch {
    // No live Supabase connection yet — treat every slot as open.
    return [];
  }
}
