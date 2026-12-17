"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wired to a real endpoint (email or Supabase table) in a later phase.
    setSubmitted(true);
  }

  return (
    <section id="contact" className="container py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
          Contact
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Get in touch</h2>
        <p className="mt-3 text-muted">Questions about group bookings, events, or partnerships? Reach out.</p>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-start gap-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-jumanji-yellow" />
            <div>
              <p className="font-display text-sm font-bold">Address</p>
              <p className="text-sm text-muted">Jumanji PlayStation & Cafe, Cairo, Egypt</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-jumanji-yellow" />
            <div>
              <p className="font-display text-sm font-bold">Phone</p>
              <p className="text-sm text-muted">+20 100 000 0000</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-jumanji-yellow" />
            <div>
              <p className="font-display text-sm font-bold">Email</p>
              <p className="text-sm text-muted">hello@jumanjicafe.com</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="space-y-4 rounded-lg border border-border bg-surface p-6"
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-muted">
              Name
            </label>
            <input
              id="name"
              required
              className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-jumanji-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-jumanji-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-muted">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              className="w-full resize-none rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-jumanji-red focus:outline-none"
            />
          </div>
          <Button type="submit" className="w-full">
            {submitted ? "Sent — we'll reply soon" : "Send message"}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
