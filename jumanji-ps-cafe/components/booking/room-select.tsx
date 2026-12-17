"use client";

import { Gamepad2, Crown, Radio, Users, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Database } from "@/types/database";

type Room = Database["public"]["Tables"]["rooms"]["Row"];

const ICONS: Record<Room["room_type"], typeof Gamepad2> = {
  standard: Gamepad2,
  vip: Crown,
  streaming: Radio,
};

export function RoomSelect({
  rooms,
  selectedId,
  onSelect,
}: {
  rooms: Room[];
  selectedId: string | null;
  onSelect: (room: Room) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {rooms.map((room) => {
        const Icon = ICONS[room.room_type];
        const active = room.id === selectedId;
        return (
          <button
            key={room.id}
            onClick={() => onSelect(room)}
            className={cn(
              "flex flex-col items-start gap-2 rounded-lg border p-5 text-start transition-colors",
              active
                ? "border-jumanji-red bg-surface-elevated shadow-[0_0_24px_-8px_rgba(232,53,44,0.5)]"
                : "border-border bg-surface hover:border-jumanji-red/40"
            )}
          >
            <Icon className={cn("h-7 w-7", active ? "text-jumanji-yellow" : "text-muted")} strokeWidth={1.5} />
            <span className="font-display text-base font-bold">{room.name}</span>
            <div className="flex items-center gap-3 text-xs text-muted">
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> {room.capacity}
              </span>
              <span className="flex items-center gap-1">
                <Cpu className="h-3.5 w-3.5" /> {room.console_count}x PS5
              </span>
            </div>
            <span className="text-jumanji-gradient font-display text-sm font-bold">
              {room.hourly_rate} EGP / hr
            </span>
          </button>
        );
      })}
    </div>
  );
}
