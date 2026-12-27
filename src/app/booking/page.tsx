import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BookingEngine } from "@/components/booking/BookingEngine";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Booking & Reservations (Demo)",
  description: "Interactive client-side reservation simulator with date selection, capacity checks, packages, add-ons, live INR GST pricing, and downloadable receipt.",
  robots: { index: false, follow: false },
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Interactive Reservation Demo"
        title="Reserve Your Coastal Escape"
        description="Experience a full-featured booking calculator with simulated availability, package discounts, optional add-ons, GST calculation, and downloadable sample receipt. Zero real payments."
        image="/images/infinity-pool.jpg"
        imageAlt="Coastal infinity pool and thatched villa deck"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Booking (Demo)", href: ROUTES.booking }]}
        fullWindow={true}
        showPolicyStrip={true}
        actions={
          <>
            <Button href="#booking-form" variant="brass" className="w-full sm:w-auto">
              Start Demo Booking
            </Button>
            <Button href={ROUTES.rooms} variant="outline-ivory" className="w-full sm:w-auto bg-lagoon-deep/25">
              Compare Suites
            </Button>
          </>
        }
      />

      <section id="booking-form" className="py-14 sm:py-20 bg-alabaster scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <BookingEngine initialRoomSlug={room} />
        </div>
      </section>
    </>
  );
}

