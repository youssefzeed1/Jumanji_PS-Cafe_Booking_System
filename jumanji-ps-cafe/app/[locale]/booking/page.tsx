import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookingFlow } from "@/components/booking/booking-flow";
import { getActiveRooms } from "@/lib/booking/queries";

export const metadata: Metadata = {
  title: "Book a Room",
  description: "Check live room availability and book your PlayStation session at Jumanji Cafe.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const rooms = await getActiveRooms();
  const { room } = await searchParams;

  return (
    <>
      <Navbar />
      <main className="container py-16">
        <div className="mb-10 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-jumanji-yellow">
            Booking
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Reserve your room</h1>
          <p className="mt-3 text-muted">Live availability — no double-booked slots, ever.</p>
        </div>
        <BookingFlow rooms={rooms} initialRoomId={room} />
      </main>
      <Footer />
    </>
  );
}
