"use client";

import { cn } from "@/lib/utils";
import { getUpcomingDates } from "@/lib/booking/hours";

export function DateSelect({
  selectedDate,
  onSelect,
}: {
  selectedDate: string | null;
  onSelect: (iso: string) => void;
}) {
  const dates = getUpcomingDates(7);

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {dates.map(({ iso, date }) => {
        const active = iso === selectedDate;
        return (
          <button
            key={iso}
            onClick={() => onSelect(iso)}
            className={cn(
              "flex min-w-[64px] flex-col items-center gap-0.5 rounded-md border px-3 py-2.5 transition-colors",
              active
                ? "border-jumanji-red bg-surface-elevated"
                : "border-border bg-surface hover:border-jumanji-red/40"
            )}
          >
            <span className="text-[10px] font-semibold uppercase text-muted">
              {date.toLocaleDateString("en-US", { weekday: "short" })}
            </span>
            <span className={cn("font-display text-lg font-bold", active && "text-jumanji-yellow")}>
              {date.getDate()}
            </span>
          </button>
        );
      })}
    </div>
  );
}
