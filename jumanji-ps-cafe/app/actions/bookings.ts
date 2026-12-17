"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

const bookingSchema = z.object({
  roomId: z.string().min(1),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  guestCount: z.number().int().min(1).max(12),
  notes: z.string().max(500).optional(),
  totalPrice: z.number().positive(),
  locale: z.enum(["en", "ar"]),
});

export type CreateBookingInput = z.infer<typeof bookingSchema>;

export type CreateBookingResult =
  | { ok: true; bookingId: string }
  | { ok: false; error: "unauthenticated" | "slot_taken" | "invalid" | "unknown" };

export async function createBooking(input: CreateBookingInput): Promise<CreateBookingResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { roomId, startsAt, endsAt, guestCount, notes, totalPrice, locale } = parsed.data;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false, error: "unauthenticated" };

  // Re-check for overlapping bookings right before insert to close the
  // race window between the client reading availability and submitting.
  const { data: conflicts, error: conflictError } = await supabase
    .from("bookings")
    .select("id")
    .eq("room_id", roomId)
    .neq("status", "cancelled")
    .lt("starts_at", endsAt)
    .gt("ends_at", startsAt);

  if (conflictError) return { ok: false, error: "unknown" };
  if (conflicts && conflicts.length > 0) return { ok: false, error: "slot_taken" };

  const { data: inserted, error: insertError } = await supabase
    .from("bookings")
    .insert({
      room_id: roomId,
      user_id: user.id,
      starts_at: startsAt,
      ends_at: endsAt,
      guest_count: guestCount,
      notes: notes ?? null,
      total_price: totalPrice,
      status: "confirmed",
    })
    .select("id")
    .single();

  if (insertError || !inserted) return { ok: false, error: "unknown" };

  revalidatePath(`/${locale}/booking`);
  return { ok: true, bookingId: inserted.id };
}

export interface MyBooking {
  id: string;
  starts_at: string;
  ends_at: string;
  status: Database["public"]["Tables"]["bookings"]["Row"]["status"];
  total_price: number;
  guest_count: number;
  room: { id: string; name: string; room_type: string } | null;
}

/** All bookings for the signed-in user, most recent first. */
export async function getMyBookings(): Promise<MyBooking[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("bookings")
    .select("id, starts_at, ends_at, status, total_price, guest_count, room:rooms(id, name, room_type)")
    .eq("user_id", user.id)
    .order("starts_at", { ascending: false });

  if (error || !data) return [];
  // Supabase types the joined relation as an array; flatten to a single object.
  return data.map((b) => ({ ...b, room: Array.isArray(b.room) ? b.room[0] ?? null : b.room }));
}

export type CancelBookingResult = { ok: true } | { ok: false; error: string };

/** Cancels a booking. Only the owning user can cancel their own booking. */
export async function cancelBooking(bookingId: string, locale: "en" | "ar"): Promise<CancelBookingResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false, error: "You must be signed in." };

  const { error } = await supabase
    .from("bookings")
    .update({ status: "cancelled" })
    .eq("id", bookingId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };

  revalidatePath(`/${locale}/booking`);
  revalidatePath(`/${locale}/profile`);
  return { ok: true };
}
