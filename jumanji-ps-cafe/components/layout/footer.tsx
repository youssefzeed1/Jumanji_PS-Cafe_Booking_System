import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Rooms", href: "/#rooms" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Book Now", href: "/booking" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
      { label: "My Bookings", href: "/booking/history" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">
            A PlayStation gaming café built for sessions with your crew — book a room, grab a
            coffee, and play.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-jumanji-red hover:text-jumanji-yellow"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-sm font-bold">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-jumanji-yellow">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-display text-sm font-bold">Visit</h4>
          <p className="mt-4 text-sm text-muted">Cairo, Egypt</p>
          <p className="mt-2 text-sm text-muted">Open daily, 12:00 PM – 2:00 AM</p>
        </div>
      </div>

      <div className="border-t border-border py-6">
        <p className="text-center text-xs text-muted">
          © {new Date().getFullYear()} Jumanji PlayStation & Cafe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
