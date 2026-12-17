import { NextResponse, type NextRequest } from "next/server";
import { getRoomBookings } from "@/lib/booking/queries";
import { generateSlotsForDate } from "@/lib/booking/hours";

export async function GET(request: NextRequest) {
  const roomId = request.nextUrl.searchParams.get("roomId");
  const date = request.nextUrl.searchParams.get("date"); // YYYY-MM-DD

  if (!roomId || !date) {
    return NextResponse.json({ error: "roomId and date are required" }, { status: 400 });
  }

  const slots = generateSlotsForDate(date);
  const rangeStart = slots[0]?.start ?? `${date}T00:00:00.000Z`;
  const rangeEnd = slots[slots.length - 1]?.end ?? `${date}T23:59:59.000Z`;

  const bookings = await getRoomBookings(roomId, rangeStart, rangeEnd);

  return NextResponse.json({ bookings });
}
