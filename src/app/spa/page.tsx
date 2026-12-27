import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SPA_RITUALS } from "@/data/experiences";
import { ROUTES, formatINR } from "@/data/brand";

export const metadata: Metadata = {
  title: "Spa & Wellness",
  description: "Botanical spa therapies, Ayurvedic rituals, and couples retreats at the fictional Ceyra Bay Wellness Pavilion.",
};

export default function SpaPage() {
  return (
    <>
      <PageHero
        eyebrow="Spa & Wellness"
        title="Botanical Rituals by the Sea"
        description="Unwind inside quiet garden treatment suites using warm herbal oils, coastal mineral salts, and restorative Ayurvedic techniques (illustrative menu)."
        image="/images/spa-sanctuary.jpg"
        imageAlt="Calm spa therapy room with warm stones and towels"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Spa & Wellness", href: ROUTES.spa }]}
        actions={<Button href={ROUTES.contact} variant="brass">Request Spa Appointment</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <SectionHeading eyebrow="Illustrative Treatment Menu" title="Signature Therapies" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPA_RITUALS.map((r) => (
              <article key={r.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">{r.category} · {r.duration}</p>
                  <h2 className="font-serif text-2xl text-lagoon-deep mt-2">{r.name}</h2>
                  <p className="text-[14px] text-driftwood leading-relaxed mt-2">{r.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-limestone-dark/50 flex justify-between items-center">
                  <span className="font-serif text-2xl text-lagoon-deep">{formatINR(r.price)}</span>
                  <Button href={ROUTES.contact} variant="outline-lagoon" className="py-2 px-4 min-h-[40px]">Enquire</Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

