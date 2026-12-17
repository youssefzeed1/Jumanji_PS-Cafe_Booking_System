"use client";

import { useEffect, useState } from "react";
import { RoomSelect } from "@/components/booking/room-select";
import { DateSelect } from "@/components/booking/date-select";
import { TimeSlotGrid } from "@/components/booking/time-slot-grid";
import { GuestStepper } from "@/components/booking/guest-stepper";
import { BookingSummary } from "@/components/booking/booking-summary";
import { getUpcomingDates, type TimeSlot } from "@/lib/booking/hours";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type Room = Database["public"]["Tables"]["rooms"]["Row"];

export function BookingFlow({ rooms, initialRoomId }: { rooms: Room[]; initialRoomId?: string }) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(
    rooms.find((r) => r.id === initialRoomId) ?? rooms[0] ?? null
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(getUpcomingDates(1)[0]?.iso ?? null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [guestCount, setGuestCount] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setIsAuthenticated(Boolean(data.user)));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => setIsAuthenticated(Boolean(session?.user)));
    return () => subscription.unsubscribe();
  }, []);

  function handleRoomSelect(room: Room) {
    setSelectedRoom(room);
    setSelectedSlot(null);
    setGuestCount(1);
  }

  function handleDateSelect(iso: string) {
    setSelectedDate(iso);
    setSelectedSlot(null);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-10 lg:col-span-2">
        <section>
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-muted">
            1. Choose a room
          </h2>
          <RoomSelect rooms={rooms} selectedId={selectedRoom?.id ?? null} onSelect={handleRoomSelect} />
        </section>

        <section>
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-muted">
            2. Choose a date
          </h2>
          <DateSelect selectedDate={selectedDate} onSelect={handleDateSelect} />
        </section>

        <section>
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-muted">
            3. Choose a time
          </h2>
          <TimeSlotGrid
            roomId={selectedRoom?.id ?? null}
            date={selectedDate}
            selectedSlot={selectedSlot}
            onSelect={setSelectedSlot}
          />
        </section>

        <section>
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-muted">
            4. Guests
          </h2>
          <GuestStepper value={guestCount} max={selectedRoom?.capacity ?? 4} onChange={setGuestCount} />
        </section>
      </div>

      <div>
        <BookingSummary
          room={selectedRoom}
          date={selectedDate}
          slot={selectedSlot}
          guestCount={guestCount}
          isAuthenticated={isAuthenticated}
        />
      </div>
    </div>
  );
}
