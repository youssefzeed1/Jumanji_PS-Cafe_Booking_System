"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

interface BookedRange {
  starts_at: string;
  ends_at: string;
}

interface UseRoomAvailability {
  bookedRanges: BookedRange[];
  loading: boolean;
  isLive: boolean;
}

/**
 * Tracks booked time ranges for a room on a given date. Does an initial
 * fetch, then subscribes to Postgres changes on `bookings` so the grid
 * updates the instant someone else books or cancels a slot — no polling.
 */
export function useRoomAvailability(roomId: string | null, date: string | null): UseRoomAvailability {
  const [bookedRanges, setBookedRanges] = useState<BookedRange[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);

  const refetch = useCallback(async () => {
    if (!roomId || !date) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/availability?roomId=${roomId}&date=${date}`);
      const json = await res.json();
      setBookedRanges(json.bookings ?? []);
    } finally {
      setLoading(false);
    }
  }, [roomId, date]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if (!roomId) return;

    const supabase = createClient();
    const channel = supabase
      .channel(`room-availability-${roomId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookings", filter: `room_id=eq.${roomId}` },
        () => refetch()
      )
      .subscribe((status) => setIsLive(status === "SUBSCRIBED"));

    return () => {
      supabase.removeChannel(channel);
    };
  }, [roomId, refetch]);

  return { bookedRanges, loading, isLive };
}
