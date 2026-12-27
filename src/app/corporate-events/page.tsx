import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { EVENT_VENUES } from "@/data/events";
import { ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Corporate Events & Team Outings",
  description: "Executive offsites, workshops, annual summits, and coastal team-building retreats at fictional Ceyra Bay Coastal Resort.",
};

export default function CorporateEventsPage() {
  const venues = EVENT_VENUES.filter((v) => v.type === "Corporate" || v.type === "Both");
  return (
    <>
      <PageHero
        eyebrow="Corporate & Offsites"
        title="Focused Work, Restorative Coast"
        description="Step away from city noise for leadership sprints, annual summits, product launches, and refreshing team-building afternoons beside the bay."
        image="/images/banquet-grand.jpg"
        imageAlt="Chandelier-lit Grand Meridian Hall prepared for summit"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Corporate Events", href: ROUTES.corporate }]}
        actions={<Button href={ROUTES.contact} variant="brass">Request Offsite Quote</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {venues.map((v) => (
            <article key={v.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3]">
                <Image src={v.image} alt={v.imageAlt} fill loading="lazy" sizes="33vw" className="object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">{v.capacitySeated} Seated · {v.areaSqFt}</p>
                <h2 className="font-serif text-2xl text-lagoon-deep">{v.name}</h2>
                <p className="text-[14px] text-driftwood flex-1">{v.description}</p>
                <ul className="space-y-1.5 text-[13px] pt-2">
                  {v.features.map((f) => <li key={f} className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />{f}</li>)}
                </ul>
                <Button href={ROUTES.contact} variant="outline-lagoon" className="w-full mt-3">Enquire</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

