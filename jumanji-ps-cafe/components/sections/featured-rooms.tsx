"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Gamepad2, Crown, Radio, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocalePath } from "@/hooks/use-locale-path";

const rooms = [
  {
    id: "standard",
    name: "Standard Room",
    icon: Gamepad2,
    capacity: "2–4 players",
    rate: "80 EGP / hr",
    description:
      "Comfortable seating, PS5 console, and a solid library of the latest titles — perfect for a casual session with friends.",
  },
  {
    id: "vip",
    name: "VIP Room",
    icon: Crown,
    capacity: "2–6 players",
    rate: "150 EGP / hr",
    description:
      "A private room with premium seating, a larger screen, ambient RGB lighting, and dedicated table service.",
  },
  {
    id: "streaming",
    name: "Streaming Room",
    icon: Radio,
    capacity: "1–3 players",
    rate: "120 EGP / hr",
    description:
      "Built for creators — capture card, ring light, and a clean backdrop so you can stream or record your session.",
  },
] as const;

export function FeaturedRooms() {
  const localePath = useLocalePath();

  return (
    <section id="rooms" className="container py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
          Rooms
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
          Pick your setup
        </h2>
        <p className="mt-3 text-muted">
          Three room types, each tuned for a different kind of session — all with live availability.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {rooms.map((room, i) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="group h-full overflow-hidden transition-colors hover:border-jumanji-red/50">
              <div className="relative flex h-40 items-center justify-center bg-jumanji-radial">
                <room.icon className="h-16 w-16 text-jumanji-yellow transition-transform group-hover:scale-110" strokeWidth={1.5} />
              </div>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold">{room.name}</h3>
                  <span className="text-jumanji-gradient font-display text-sm font-bold">
                    {room.rate}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                  <Users className="h-3.5 w-3.5" />
                  {room.capacity}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{room.description}</p>
                <Link href={localePath(`/booking?room=${room.id}`)}>
                  <Button variant="outline" size="sm" className="mt-6 w-full">
                    Check availability
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
