"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Omar K.",
    text: "Booked a VIP room for a friend's birthday — the live availability screen made it easy to grab a slot last minute. Setup was spotless.",
    rating: 5,
  },
  {
    name: "Nour A.",
    text: "The streaming room is genuinely useful, not just a marketing name. Capture card worked first try and the lighting is solid.",
    rating: 5,
  },
  {
    name: "Youssef M.",
    text: "Come here most weekends. Staff are friendly, the menu is better than I expected from a gaming café, and rooms are never as loud as you'd think.",
    rating: 4,
  },
];

export function Reviews() {
  return (
    <section className="container py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
          Reviews
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">What players say</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="h-full p-6">
              <CardContent className="p-0">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${idx < r.rating ? "fill-jumanji-yellow text-jumanji-yellow" : "text-border"}`}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">&ldquo;{r.text}&rdquo;</p>
                <p className="mt-4 font-display text-sm font-bold">{r.name}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
