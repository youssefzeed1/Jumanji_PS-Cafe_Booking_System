/**
 * Café hours: 12:00 PM – 2:00 AM (next day), 1-hour slots.
 * CLOSE_HOUR is expressed as 24 + 2 so slot math can stay linear
 * across the midnight boundary.
 */
export const OPEN_HOUR = 12;
export const CLOSE_HOUR = 26; // 2 AM next day
export const SLOT_LENGTH_HOURS = 1;

export interface TimeSlot {
  /** ISO start timestamp */
  start: string;
  /** ISO end timestamp */
  end: string;
  /** Display label, e.g. "8:00 PM" */
  label: string;
}

/**
 * Builds every hourly slot for the given calendar date (in the venue's
 * local time), from opening to closing.
 */
export function generateSlotsForDate(dateISO: string): TimeSlot[] {
  const base = new Date(`${dateISO}T00:00:00`);
  const slots: TimeSlot[] = [];

  for (let hour = OPEN_HOUR; hour < CLOSE_HOUR; hour += SLOT_LENGTH_HOURS) {
    const start = new Date(base);
    start.setHours(hour, 0, 0, 0);
    const end = new Date(start);
    end.setHours(start.getHours() + SLOT_LENGTH_HOURS);

    slots.push({
      start: start.toISOString(),
      end: end.toISOString(),
      label: start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    });
  }

  return slots;
}

/** True if a slot overlaps any existing (non-cancelled) booking window. */
export function isSlotBooked(
  slot: TimeSlot,
  bookings: { starts_at: string; ends_at: string }[]
): boolean {
  const slotStart = new Date(slot.start).getTime();
  const slotEnd = new Date(slot.end).getTime();

  return bookings.some((b) => {
    const bStart = new Date(b.starts_at).getTime();
    const bEnd = new Date(b.ends_at).getTime();
    return slotStart < bEnd && slotEnd > bStart;
  });
}

/** Next 7 selectable dates, starting today, as ISO "YYYY-MM-DD" strings. */
export function getUpcomingDates(days = 7): { iso: string; date: Date }[] {
  const out: { iso: string; date: Date }[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push({ iso: d.toISOString().slice(0, 10), date: d });
  }
  return out;
}
