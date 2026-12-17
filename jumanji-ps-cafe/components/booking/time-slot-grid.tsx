"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { generateSlotsForDate, isSlotBooked, type TimeSlot } from "@/lib/booking/hours";
import { useRoomAvailability } from "@/hooks/use-room-availability";

export function TimeSlotGrid({
  roomId,
  date,
  selectedSlot,
  onSelect,
}: {
  roomId: string | null;
  date: string | null;
  selectedSlot: TimeSlot | null;
  onSelect: (slot: TimeSlot) => void;
}) {
  const { bookedRanges, loading, isLive } = useRoomAvailability(roomId, date);

  if (!roomId || !date) {
    return <p className="text-sm text-muted">Pick a room and date to see live availability.</p>;
  }

  const slots = generateSlotsForDate(date);
  const now = Date.now();

  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-live">
        <span className="relative flex h-2 w-2">
          {isLive && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
        </span>
        {isLive ? "Live availability" : loading ? "Checking availability…" : "Availability"}
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {slots.map((slot) => {
          const past = new Date(slot.start).getTime() < now;
          const booked = isSlotBooked(slot, bookedRanges) || past;
          const selected = selectedSlot?.start === slot.start;

          return (
            <motion.button
              key={slot.start}
              disabled={booked}
              onClick={() => onSelect(slot)}
              whileTap={!booked ? { scale: 0.95 } : undefined}
              className={cn(
                "rounded-md border px-2 py-2.5 text-xs font-semibold transition-colors",
                booked && "cursor-not-allowed border-border/60 bg-surface/40 text-muted/50 line-through",
                !booked && !selected && "border-border bg-surface text-foreground hover:border-live/60 hover:bg-live/5",
                selected && "border-live bg-live/15 text-live shadow-[0_0_16px_-4px_rgba(53,208,232,0.6)]"
              )}
            >
              {slot.label}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 flex gap-4 text-[11px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-border bg-surface" /> Open
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-live bg-live/15" /> Selected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-border/60 bg-surface/40" /> Booked
        </span>
      </div>
    </div>
  );
}
