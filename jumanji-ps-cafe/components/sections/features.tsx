"use client";

import { motion } from "framer-motion";
import { Wifi, Coffee, Trophy, Clock, Gamepad, ShieldCheck } from "lucide-react";

const features = [
  { icon: Wifi, title: "Free high-speed WiFi", desc: "Fibre connection across every room." },
  { icon: Coffee, title: "Full café menu", desc: "Coffee, snacks, and meals served to your room." },
  { icon: Trophy, title: "Tournament nights", desc: "Weekly FIFA and Tekken brackets with prizes." },
  { icon: Clock, title: "Live availability", desc: "See open rooms in real time before you book." },
  { icon: Gamepad, title: "Latest titles", desc: "PS5 library refreshed with new releases monthly." },
  { icon: ShieldCheck, title: "Secure booking", desc: "Instant confirmation, easy cancellation." },
];

export function Features() {
  return (
    <section className="bg-surface/40 py-24">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
            Why Jumanji
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Everything you need to game</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-lg border border-border bg-surface p-6"
            >
              <f.icon className="h-8 w-8 text-jumanji-yellow" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-base font-bold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
