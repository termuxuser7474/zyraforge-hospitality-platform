import Image from "next/image";
import type { ReactNode } from "react";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { PolicyStrip } from "@/components/ui/PolicyStrip";
import { BRAND } from "@/data/brand";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  breadcrumbs: { name: string; href: string }[];
  actions?: ReactNode;
  showPolicyStrip?: boolean;
  fullWindow?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
  actions,
  showPolicyStrip = true,
  fullWindow = true,
}: PageHeroProps) {
  return (
    <div className={fullWindow ? "min-h-[100svh] flex flex-col" : "flex flex-col"}>
      <section
        className={`relative flex-1 flex flex-col justify-between bg-lagoon-deep overflow-hidden ${
          fullWindow ? "min-h-0" : "min-h-[60svh]"
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-lagoon-deep/80 via-lagoon-deep/38 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-lagoon-deep/88 via-lagoon-deep/30 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-lagoon-deep/80 via-lagoon-deep/40 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex-1 flex flex-col justify-between w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-[76px] sm:pt-[84px] pb-4 sm:pb-6">
          <div className="flex-1 flex flex-col justify-center py-4 sm:py-6">
            <div>
              <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne mb-2.5 sm:mb-3 drop-shadow-sm">
                {eyebrow}
              </p>
              <h1 className="font-serif text-[clamp(2.35rem,4.6vw,4.25rem)] text-cream leading-[1.04] tracking-[-0.015em] max-w-3xl drop-shadow-[0_2px_18px_rgba(9,29,35,0.45)]">
                {title}
              </h1>
              <p className="mt-3.5 max-w-2xl text-[15px] sm:text-[16px] text-alabaster/92 leading-[1.64] drop-shadow-[0_1px_10px_rgba(9,29,35,0.45)]">
                {description}
              </p>
              {actions && (
                <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                  {actions}
                </div>
              )}
            </div>
          </div>

          <div className="pt-3.5 sm:pt-4 border-t border-cream/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-[10px] tracking-[0.18em] uppercase text-alabaster/80">
              Fictional Portfolio Demonstration · {BRAND.agency.name}
            </p>
            <p className="text-[10px] tracking-[0.18em] uppercase text-champagne/90">
              {BRAND.locationLabel}
            </p>
          </div>
        </div>
      </section>
      {showPolicyStrip && <PolicyStrip />}
    </div>
  );
}

