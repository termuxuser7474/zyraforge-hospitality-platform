import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore 18 curated, licensed stock photographs across Ceyra Bay Coastal Resort's pools, suites, dining, shoreline, and event pavilions.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        title="Scenes From the Sanctuary"
        description="Filter across pools, suites, dining, shoreline, and event pavilions — select any photograph for full-screen keyboard-accessible lightbox viewing."
        image="/images/coastal-palms.jpg"
        imageAlt="Pastel coastal dusk framed by swaying palm silhouettes"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Gallery", href: ROUTES.gallery }]}
        actions={<Button href={ROUTES.booking} variant="brass">Book Demo Stay</Button>}
      />

      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <GalleryGrid showFilters={true} />
        </div>
      </section>
    </>
  );
}

