"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, User } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { useLocalePath } from "@/hooks/use-locale-path";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const t = useTranslations("nav");
  const localePath = useLocalePath();
  const [open, setOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setIsAuthenticated(Boolean(data.user)));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => setIsAuthenticated(Boolean(session?.user)));
    return () => subscription.unsubscribe();
  }, []);

  const links = [
    { href: "/", label: t("home") },
    { href: "/#rooms", label: t("rooms") },
    { href: "/booking", label: t("booking") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <nav className="container flex h-[72px] items-center justify-between py-3">
        <Link href={localePath("/")} aria-label="Jumanji home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={localePath(link.href)}
                className="font-display text-sm font-semibold text-foreground/90 transition-colors hover:text-jumanji-yellow"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LocaleSwitcher />
          {isAuthenticated ? (
            <Link href={localePath("/profile")}>
              <Button variant="outline" size="sm">
                <User className="h-4 w-4" />
                Profile
              </Button>
            </Link>
          ) : (
            <Link href={localePath("/login")}>
              <Button variant="outline" size="sm">
                {t("login")}
              </Button>
            </Link>
          )}
          <Link href={localePath("/booking")}>
            <Button size="sm">{t("booking")}</Button>
          </Link>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <ul className="container flex flex-col gap-1 py-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localePath(link.href)}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-display text-sm font-semibold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex items-center gap-3">
                <LocaleSwitcher />
              </li>
              <li className="mt-3 flex gap-3">
                {isAuthenticated ? (
                  <Link href={localePath("/profile")} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Profile
                    </Button>
                  </Link>
                ) : (
                  <Link href={localePath("/login")} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      {t("login")}
                    </Button>
                  </Link>
                )}
                <Link href={localePath("/booking")} className="flex-1">
                  <Button size="sm" className="w-full">
                    {t("booking")}
                  </Button>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
