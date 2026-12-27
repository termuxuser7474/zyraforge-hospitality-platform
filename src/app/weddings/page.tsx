import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { EVENT_VENUES } from "@/data/events";
import { ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Weddings & Celebrations",
  description: "Coastal wedding pavilions, chandelier banquet halls, and sunset lawns at fictional Ceyra Bay Coastal Resort.",
};

export default function WeddingsPage() {
  const venues = EVENT_VENUES.filter((v) => v.type === "Wedding" || v.type === "Both");
  return (
    <>
      <PageHero
        eyebrow="Weddings & Celebrations"
        title="Gather Beneath Lanterns & Palms"
        description="From intimate courtyard ceremonies to 1,200-guest open-air coastal receptions, every fictional venue pairs indoor elegance with breezy lawns."
        image="/images/wedding-hall.jpg"
        imageAlt="Bayview Conservatory reception hall with warm string lights"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Weddings", href: ROUTES.weddings }]}
        actions={<Button href={ROUTES.contact} variant="brass">Wedding Enquiry (Demo)</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          {venues.map((v, i) => (
            <article key={v.id} className="grid grid-cols-1 lg:grid-cols-12 bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden">
              <div className={`lg:col-span-5 relative min-h-[260px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image src={v.image} alt={v.imageAlt} fill loading="lazy" sizes="42vw" className="object-cover" />
              </div>
              <div className={`lg:col-span-7 p-7 sm:p-10 space-y-4 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="text-[10px] uppercase tracking-[0.22em] text-brass-dark font-medium">{v.areaSqFt} · Up to {v.capacityReception} Reception</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-lagoon-deep">{v.name}</h2>
                <p className="text-[15px] text-driftwood leading-[1.75]">{v.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px]">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-2"><Check className="w-4 h-4 text-brass-dark" aria-hidden="true" />{f}</li>
                  ))}
                </ul>
                <Button href={ROUTES.contact} variant="lagoon">Request Wedding Proposal</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

