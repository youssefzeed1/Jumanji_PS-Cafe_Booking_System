import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Rajdhani, Cairo, Inter } from "next/font/google";
import { Toaster } from "sonner";
import { locales, type Locale } from "@/i18n";
import { notFound } from "next/navigation";
import "../globals.css";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Jumanji PlayStation & Cafe",
    template: "%s | Jumanji PlayStation & Cafe",
  },
  description:
    "Book a PlayStation gaming room at Jumanji Cafe. Live availability, VIP and streaming rooms, and a full café menu.",
  openGraph: {
    siteName: "Jumanji PlayStation & Cafe",
    type: "website",
  },
};

// Every route in this app reads cookies (Supabase auth) or live data
// (booking availability), so pages render dynamically rather than being
// statically prerendered per locale at build time.

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) notFound();

  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body
        className={`${rajdhani.variable} ${cairo.variable} ${inter.variable} font-body`}
      >
        <NextIntlClientProvider messages={messages}>
          {children}
          <Toaster
            theme="dark"
            position={dir === "rtl" ? "top-left" : "top-right"}
            toastOptions={{
              style: {
                background: "#111834",
                border: "1px solid #232B52",
                color: "#F4F6FB",
              },
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
