import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PACKAGES } from "@/data/packages";
import { ROUTES, formatINR } from "@/data/brand";

export const metadata: Metadata = {
  title: "Packages & Special Offers",
  description: "Compare illustrative fictional resort packages for couples, families, wellness guests, and corporate offsites.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages & Special Offers"
        title="Seasonal Retreats, Thoughtfully Bundled"
        description="Illustrative sample packages integrated directly into our live interactive booking calculator — select any package to see savings calculated automatically."
        image="/images/tropical-pool.jpg"
        imageAlt="White sandy shoreline framed by lush coastal palms"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Packages", href: ROUTES.packages }]}
        actions={<Button href={ROUTES.booking} variant="brass">Calculate Stay Total</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <SectionHeading eyebrow="Compare Packages" title="Choose Your Ideal Pace" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PACKAGES.map((p) => (
              <article key={p.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] px-3 py-1 bg-limestone text-lagoon-deep rounded-[2px] font-medium">{p.badge}</span>
                    <span className="text-[12px] text-brass-dark font-medium">
                      {p.perNightSavingsPct > 0 ? `Save ${p.perNightSavingsPct}% nightly` : "Standard flexible"}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl text-lagoon-deep">{p.name}</h2>
                  <p className="text-[13px] text-lagoon font-medium">Ideal for: {p.recommendedFor} · Min {p.nights} {p.nights === 1 ? "night" : "nights"}</p>
                  <p className="text-[14px] text-driftwood leading-relaxed">{p.summary}</p>
                  <ul className="space-y-2 text-[14px] pt-2">
                    {p.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5"><Check className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" /><span>{inc}</span></li>
                    ))}
                  </ul>
                  <p className="text-[12px] text-driftwood pt-2">
                    Package add-on fee: <strong>{p.priceModifierPerStay > 0 ? formatINR(p.priceModifierPerStay) : "Included"}</strong> · {p.excluded}
                  </p>
                </div>
                <Button href={ROUTES.booking} variant="lagoon" className="w-full sm:w-auto self-start">
                  Select in Booking Demo
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

