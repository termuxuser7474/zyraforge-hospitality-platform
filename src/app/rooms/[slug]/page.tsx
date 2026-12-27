import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { ROOMS, getRoomBySlug } from "@/data/rooms";
import { ROUTES, formatINR } from "@/data/brand";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return { title: "Room Not Found" };
  return {
    title: room.name,
    description: `${room.shortDescription} Illustrative sample rate: ${formatINR(room.nightlyRate)}/night.`,
  };
}

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${room.category} · ${room.sizeSqFt} sq ft`}
        title={room.name}
        description={room.shortDescription}
        image={room.image}
        imageAlt={room.imageAlt}
        breadcrumbs={[
          { name: "Home", href: ROUTES.home },
          { name: "Rooms", href: ROUTES.rooms },
          { name: room.name, href: ROUTES.roomDetail(room.slug) },
        ]}
        actions={
          <>
            <Button href={`${ROUTES.booking}?room=${room.slug}`} variant="brass">
              Book Demo · {formatINR(room.nightlyRate)}/nt
            </Button>
            <Button href={ROUTES.rooms} variant="outline-ivory">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              All Rooms
            </Button>
          </>
        }
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-lagoon-deep">Overview &amp; Amenities</h2>
            <p className="text-[15px] text-driftwood leading-[1.8]">{room.description}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {room.amenities.map((a) => (
                <li key={a} className="bg-cream border border-limestone-dark/70 rounded-[2px] px-4 py-3.5 flex items-center gap-2.5 text-[14px]">
                  <Check className="w-4 h-4 text-brass-dark shrink-0" aria-hidden="true" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {room.gallery.map((src, i) => (
                <div key={src + i} className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-limestone">
                  <Image src={src} alt={`${room.name} view ${i + 1}`} fill loading="lazy" sizes="30vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-8 space-y-5 lg:sticky lg:top-24">
              <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">Illustrative Sample Tariff</p>
              <p className="font-serif text-4xl text-lagoon-deep">
                {formatINR(room.nightlyRate)} <span className="text-[14px] font-sans text-driftwood">/ night + GST</span>
              </p>
              <dl className="divide-y divide-limestone-dark/50 text-[14px]">
                <div className="py-3 flex justify-between"><dt className="text-driftwood">Area</dt><dd className="font-medium">{room.sizeSqFt} sq ft</dd></div>
                <div className="py-3 flex justify-between"><dt className="text-driftwood">Bed</dt><dd className="font-medium">{room.bedType}</dd></div>
                <div className="py-3 flex justify-between"><dt className="text-driftwood">Occupancy</dt><dd className="font-medium">{room.maxAdults} Adults, {room.maxChildren} Children</dd></div>
                <div className="py-3 flex justify-between"><dt className="text-driftwood">View</dt><dd className="font-medium">{room.view}</dd></div>
                <div className="py-3 flex justify-between"><dt className="text-driftwood">Demo Availability</dt><dd className="font-medium text-success">{room.availableUnitsSample} of {room.totalUnits} open</dd></div>
              </dl>
              <Button href={`${ROUTES.booking}?room=${room.slug}`} variant="lagoon" className="w-full">
                Reserve in Booking Demo
              </Button>
              <p className="text-[11px] text-driftwood text-center">
                Fictional showcase — <Link href={ROUTES.contact} className="underline">enquire via demo form</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

