"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocalePath } from "@/hooks/use-locale-path";

const plans = [
  {
    name: "Standard",
    price: "80",
    unit: "EGP / hr",
    features: ["PS5 console", "Standard seating", "Access to full game library", "Free WiFi"],
    highlighted: false,
  },
  {
    name: "VIP",
    price: "150",
    unit: "EGP / hr",
    features: [
      "Private room",
      "Premium seating & RGB",
      "Dedicated table service",
      "Priority booking",
      "Free WiFi",
    ],
    highlighted: true,
  },
  {
    name: "Streaming",
    price: "120",
    unit: "EGP / hr",
    features: ["Capture card & ring light", "Clean backdrop", "PS5 console", "Free WiFi"],
    highlighted: false,
  },
];

export function Pricing() {
  const localePath = useLocalePath();

  return (
    <section id="pricing" className="container py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
          Pricing
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Simple, hourly pricing</h2>
        <p className="mt-3 text-muted">No memberships required — pay only for the time you play.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card
              className={cn(
                "flex h-full flex-col p-8",
                plan.highlighted && "border-jumanji-red/60 shadow-[0_0_40px_-12px_rgba(232,53,44,0.5)]"
              )}
            >
              {plan.highlighted && (
                <span className="mb-4 w-fit rounded-full bg-jumanji-gradient px-3 py-1 text-xs font-bold text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-bold">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold">{plan.price}</span>
                <span className="text-sm text-muted">{plan.unit}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-live" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={localePath("/booking")} className="mt-8">
                <Button variant={plan.highlighted ? "gradient" : "outline"} className="w-full">
                  Book this room
                </Button>
              </Link>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
