import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { DINING_VENUES, SAMPLE_MENU_ITEMS } from "@/data/dining";
import { ROUTES, formatINR } from "@/data/brand";

export const metadata: Metadata = {
  title: "Dining & Restaurants",
  description: "Explore Ceyra Bay's fictional dining concepts: Saffron & Salt, The Palm Veranda, and Shoreline Tea Deck with illustrative seasonal menu items.",
};

export default function DiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Dining & Restaurants"
        title="Seasonal Coastal Gastronomy"
        description="Three fictional culinary settings uniting heritage coastal recipes, open-air tropical breakfasts, and golden-hour botanical mocktails."
        image="/images/dining-feast.jpg"
        imageAlt="Plated coastal Indian dining experience at Saffron and Salt"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Dining", href: ROUTES.dining }]}
        actions={<Button href={ROUTES.contact} variant="brass">Reserve Table (Demo)</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
          {DINING_VENUES.map((v, i) => (
            <article key={v.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-limestone">
                  <Image src={v.image} alt={v.imageAlt} fill loading="lazy" sizes="50vw" className="object-cover" />
                </div>
              </div>
              <div className={`lg:col-span-6 space-y-4 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">{v.setting} · {v.cuisine}</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-lagoon-deep">{v.name}</h2>
                <p className="text-[15px] text-driftwood leading-[1.8]">{v.description}</p>
                <p className="text-[12px] text-lagoon font-medium">{v.hoursSample}</p>
                <ul className="space-y-2 text-[14px]">
                  {v.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2"><Check className="w-4 h-4 text-brass-dark" aria-hidden="true" />{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <div className="pt-8 border-t border-limestone-dark/60 space-y-8">
            <SectionHeading eyebrow="Illustrative Tasting Notes" title="Sample Menu Highlights" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SAMPLE_MENU_ITEMS.map((item) => (
                <div key={item.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 space-y-2">
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.18em] text-brass-dark font-medium">
                    <span>{item.venue}</span><span>{item.dietary}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-lagoon-deep">{item.name}</h3>
                  <p className="text-[13px] text-driftwood">{item.description}</p>
                  <p className="font-medium text-lagoon-deep pt-1">{formatINR(item.price)} <span className="text-[11px] text-driftwood">(sample)</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

