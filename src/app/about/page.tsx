import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { BRAND, ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "About the Sanctuary",
  description: "The fictional brand story, architectural philosophy, and portfolio context behind Ceyra Bay Coastal Resort & Spa by ZyraForge.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Fictional Story"
        title="Crafted for Unhurried Coastal Living"
        description="Conceived as a quiet architectural alternative to crowded city hotels, Ceyra Bay imagines what a modern coastal sanctuary feels like online and in person."
        image="/images/resort-lagoon.jpg"
        imageAlt="Sandstone coastal architecture overlooking serene turquoise lagoon waters"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "About", href: ROUTES.about }]}
        actions={<Button href={ROUTES.rooms} variant="brass">Explore Suites &amp; Villas</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading eyebrow="Design Ethos" title="Natural Materials, Restrained Luxury" />
            <p className="text-[15px] text-driftwood leading-[1.8]">
              Every touchpoint in this fictional brand pairs warm limestone neutrals, brushed terracotta brass, and deep coastal slate tones with airy serif typography and calm horizontal rhythm.
            </p>
            <p className="text-[15px] text-driftwood leading-[1.8]">
              {BRAND.disclosure}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={ROUTES.booking} variant="lagoon">Try Booking Simulator</Button>
              <Button href={ROUTES.portfolio} variant="outline-lagoon">View Case Study</Button>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
              <Image src="/images/villa-lounge.jpg" alt="Ceyra Bay lounge interior with arched glass doors" fill loading="lazy" sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] mt-8">
              <Image src="/images/beach-cabanas.jpg" alt="Palm-shaded timber cabanas along sandy coast" fill loading="lazy" sizes="25vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

