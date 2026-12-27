import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Common questions regarding the fictional Ceyra Bay demo resort, simulated booking engine, dining, spa, events, and ZyraForge portfolio.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Guest Information"
        title="Frequently Asked Questions"
        description="Answers covering simulated reservations, suites, coastal dining, spa therapies, event capacities, and how this ZyraForge demo operates."
        image="/images/beach-cabanas.jpg"
        imageAlt="Palm-shaded timber beach cabanas along warm coast"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "FAQ", href: ROUTES.faq }]}
        actions={<Button href={ROUTES.contact} variant="brass">Ask a Demo Question</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}

