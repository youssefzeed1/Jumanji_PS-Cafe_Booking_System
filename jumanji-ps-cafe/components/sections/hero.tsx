"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLocalePath } from "@/hooks/use-locale-path";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const t = useTranslations("home");
  const localePath = useLocalePath();

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      {/* Signal-pulse backdrop — echoes the logo's wireless arcs */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-jumanji-yellow/20"
            style={{
              animation: "signal-pulse 3.5s cubic-bezier(0,0,0.2,1) infinite",
              animationDelay: `${i * 1.1}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-20 bg-jumanji-radial" />

      <div className="container relative flex flex-col items-center py-24 text-center">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.span
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-live/40 bg-live/10 px-4 py-1.5 text-xs font-semibold text-live"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            Live room availability
          </motion.span>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            <span className="text-jumanji-gradient">{t("heroTitle")}</span>
          </motion.h1>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-lg text-muted">
            {t("heroSubtitle")}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href={localePath("/booking")}>
              <Button size="lg">{t("cta")}</Button>
            </Link>
            <Link href={localePath("/#rooms")}>
              <Button size="lg" variant="outline">
                View Rooms
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
