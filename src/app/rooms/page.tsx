import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { RoomComparison } from "@/components/sections/RoomComparison";
import { ROOMS } from "@/data/rooms";
import { ROUTES, formatINR } from "@/data/brand";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description: "Explore six fictional luxury suites, plunge-pool villas, and multi-bedroom coastal pavilions with side-by-side comparison and demo booking.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Accommodation"
        title="Coastal Suites & Private Villas"
        description="Six fictional room categories designed for couples, families, and executive retreats — complete with individual detail pages, comparison table, and live demo pricing."
        image="/images/suite-ocean.jpg"
        imageAlt="Ocean Breeze Suite featuring airy canopy bed"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Rooms & Suites", href: ROUTES.rooms }]}
        actions={<Button href={ROUTES.booking} variant="brass">Check Demo Availability</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.map((room) => (
              <article key={room.slug} className="group bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden flex flex-col">
                <Link href={ROUTES.roomDetail(room.slug)} className="relative aspect-[4/3] bg-limestone overflow-hidden block">
                  <Image src={room.image} alt={room.imageAlt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">
                    <span>{room.category}</span><span>{room.sizeSqFt} sq ft</span>
                  </div>
                  <h2 className="font-serif text-2xl text-lagoon-deep mt-1.5">{room.name}</h2>
                  <p className="text-[14px] text-driftwood leading-[1.7] mt-2 flex-1">{room.shortDescription}</p>
                  <div className="mt-5 pt-4 border-t border-limestone-dark/50 flex items-center justify-between">
                    <span className="font-serif text-xl text-lagoon-deep">{formatINR(room.nightlyRate)}<span className="text-[11px] font-sans text-driftwood"> / night</span></span>
                    <Link href={ROUTES.roomDetail(room.slug)} className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-lagoon-deep hover:text-brass-dark">
                      Details <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-6">
            <SectionHeading eyebrow="At a Glance" title="Compare All Categories" />
            <RoomComparison />
          </div>
        </div>
      </section>
    </>
  );
}

