"use client";

import { useState } from "react";
import { AccordionItem } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How far in advance can I book a room?",
    a: "You can book up to 14 days ahead. Same-day bookings are available whenever a room shows as live-available.",
  },
  {
    q: "Can I cancel or reschedule my booking?",
    a: "Yes — cancel or change your time slot from 'My Bookings' up to 2 hours before your session starts, free of charge.",
  },
  {
    q: "Do I need to bring my own controller or account?",
    a: "No, everything is provided. If you'd like to play on your own PSN account, you're welcome to log in on the console.",
  },
  {
    q: "Is food and drink allowed in the rooms?",
    a: "Yes — order directly from the café menu and it's brought straight to your room during your session.",
  },
  {
    q: "What happens if I'm late?",
    a: "Your room is held for 15 minutes past the booking start time. After that, it may be released to walk-ins.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="container py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
          FAQ
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Questions, answered</h2>
      </div>

      <div className="mx-auto max-w-2xl">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={faq.q}
            question={faq.q}
            answer={faq.a}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
}
