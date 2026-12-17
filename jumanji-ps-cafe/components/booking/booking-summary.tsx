"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { createBooking } from "@/app/actions/bookings";
import { useLocalePath } from "@/hooks/use-locale-path";
import type { TimeSlot } from "@/lib/booking/hours";
import type { Database } from "@/types/database";

type Room = Database["public"]["Tables"]["rooms"]["Row"];

export function BookingSummary({
  room,
  date,
  slot,
  guestCount,
  isAuthenticated,
}: {
  room: Room | null;
  date: string | null;
  slot: TimeSlot | null;
  guestCount: number;
  isAuthenticated: boolean;
}) {
  const [submitting, setSubmitting] = useState(false);
  const locale = useLocale() as "en" | "ar";
  const localePath = useLocalePath();
  const router = useRouter();

  const ready = Boolean(room && date && slot);
  const total = room ? room.hourly_rate : 0;

  async function handleConfirm() {
    if (!room || !slot) return;

    if (!isAuthenticated) {
      router.push(`${localePath("/login")}?next=/booking`);
      return;
    }

    setSubmitting(true);
    const result = await createBooking({
      roomId: room.id,
      startsAt: slot.start,
      endsAt: slot.end,
      guestCount,
      totalPrice: total,
      locale,
    });
    setSubmitting(false);

    if (result.ok) {
      toast.success("Booking confirmed! See you at Jumanji.");
    } else if (result.error === "slot_taken") {
      toast.error("That slot was just taken — pick another time.");
    } else if (result.error === "unauthenticated") {
      router.push(`${localePath("/login")}?next=/booking`);
    } else {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <Card className="sticky top-24 p-6">
      <CardContent className="space-y-4 p-0">
        <h3 className="font-display text-lg font-bold">Your booking</h3>

        <div className="space-y-2 text-sm">
          <SummaryRow label="Room" value={room?.name ?? "—"} />
          <SummaryRow
            label="Date"
            value={date ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—"}
          />
          <SummaryRow label="Time" value={slot?.label ?? "—"} />
          <SummaryRow label="Guests" value={String(guestCount)} />
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm text-muted">Total</span>
          <span className="text-jumanji-gradient font-display text-2xl font-bold">
            {total} <span className="text-sm">EGP</span>
          </span>
        </div>

        <Button className="w-full" size="lg" disabled={!ready || submitting} onClick={handleConfirm}>
          {submitting ? "Confirming…" : isAuthenticated ? "Confirm booking" : "Log in to confirm"}
        </Button>

        {!ready && <p className="text-center text-xs text-muted">Select a room, date, and time to continue.</p>}
      </CardContent>
    </Card>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
