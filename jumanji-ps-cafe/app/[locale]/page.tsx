import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { FeaturedRooms } from "@/components/sections/featured-rooms";
import { Pricing } from "@/components/sections/pricing";
import { Features } from "@/components/sections/features";
import { Reviews } from "@/components/sections/reviews";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { LocationMap } from "@/components/sections/location-map";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Jumanji PlayStation & Cafe — Book a Gaming Room",
  description:
    "Book a PlayStation gaming room at Jumanji Cafe in Cairo. Live room availability, VIP and streaming rooms, hourly pricing, and a full café menu.",
  alternates: {
    languages: { en: "/en", ar: "/ar" },
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedRooms />
      <Pricing />
      <Features />
      <Reviews />
      <FAQ />
      <Contact />
      <LocationMap />
      <Footer />
    </>
  );
}
