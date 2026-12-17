"use client";

import { Minus, Plus } from "lucide-react";

export function GuestStepper({
  value,
  max,
  onChange,
}: {
  value: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-jumanji-red disabled:opacity-40"
        aria-label="Decrease guests"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-6 text-center font-display text-lg font-bold">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-jumanji-red disabled:opacity-40"
        aria-label="Increase guests"
      >
        <Plus className="h-4 w-4" />
      </button>
      <span className="text-xs text-muted">max {max}</span>
    </div>
  );
}
