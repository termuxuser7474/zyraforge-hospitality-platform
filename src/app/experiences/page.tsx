import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { EXPERIENCES } from "@/data/experiences";
import { ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Experiences & Activities",
  description: "Coastal pools, dawn walks, kayaking, beach cabanas, volleyball, and garden wellness at fictional Ceyra Bay Coastal Resort.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences & Activities"
        title="Saltwater Mornings & Shaded Afternoons"
        description="Curated outdoor recreation, lagoon swimming, guided sunrise walks, and relaxed family lawn games across our fictional coastal estate."
        image="/images/beachfront-dawn.jpg"
        imageAlt="Golden sunrise over calm coastal waters"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Experiences", href: ROUTES.experiences }]}
        actions={<Button href={ROUTES.booking} variant="brass">Plan Demo Stay</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERIENCES.map((e) => (
            <article key={e.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] bg-limestone">
                <Image src={e.image} alt={e.imageAlt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">{e.category} · {e.duration}</p>
                <h2 className="font-serif text-2xl text-lagoon-deep mt-1.5">{e.title}</h2>
                <p className="text-[14px] text-driftwood leading-[1.7] mt-2 flex-1">{e.description}</p>
                <p className="mt-4 pt-3 border-t border-limestone-dark/50 text-[12px] font-medium text-lagoon">{e.included}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

