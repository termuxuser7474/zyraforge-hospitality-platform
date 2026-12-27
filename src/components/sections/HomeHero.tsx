"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BRAND, ROUTES } from "@/data/brand";

const FACTS = [
  { value: "6 Categories", label: "Coastal Suites & Villas" },
  { value: "3 Venues", label: "Seasonal Dining & Tea Deck" },
  { value: "Up to 1,200", label: "Event & Wedding Capacity" },
];

export function HomeHero() {
  return (
    <section
      aria-label="Welcome to Ceyra Bay Coastal Resort"
      className="relative flex-1 min-h-0 flex flex-col justify-between bg-lagoon-deep overflow-hidden"
    >
      <Image
        src="/images/resort-hero.jpg"
        alt="Ceyra Bay sunset horizon infinity pool bordered by swaying coastal palms"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-lagoon-deep/80 via-lagoon-deep/36 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-lagoon-deep/88 via-lagoon-deep/30 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-lagoon-deep/78 via-lagoon-deep/38 to-transparent pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex-1 flex flex-col justify-between w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-[76px] sm:pt-[84px] pb-4 sm:pb-6">
        <div className="flex-1 flex flex-col justify-center py-4 sm:py-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-champagne mb-2.5 sm:mb-3">
              {BRAND.locationLabel} · Portfolio Demo
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.75rem)] text-cream leading-[1.03] tracking-[-0.015em] drop-shadow-[0_2px_18px_rgba(9,29,35,0.45)]">
              Where the Breeze <span className="italic font-normal">Slows Time.</span>
            </h1>
            <p className="mt-3.5 max-w-lg text-[15px] sm:text-[16px] text-alabaster/92 leading-[1.6]">
              A fictional coastal sanctuary showcasing modern luxury hospitality
              design, interactive booking calculation, curated dining, spa
              wellness, and a full admin dashboard — built by ZyraForge.
            </p>
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <Button href={ROUTES.booking} variant="brass" className="w-full sm:w-auto shadow-lg shadow-black/20">
                Try Booking Demo
              </Button>
              <Button href={ROUTES.admin} variant="outline-ivory" className="w-full sm:w-auto bg-lagoon-deep/25">
                Explore Admin Demo
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="pt-3.5 sm:pt-4 border-t border-cream/25 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <dl className="grid grid-cols-3 gap-3 sm:gap-10">
            {FACTS.map((f) => (
              <div key={f.value}>
                <dt className="font-serif text-[16px] sm:text-2xl lg:text-[26px] text-cream leading-none whitespace-nowrap">
                  {f.value}
                </dt>
                <dd className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-champagne/90 mt-1.5">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href="#sanctuary-intro"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-alabaster/90 hover:text-champagne transition-colors group shrink-0"
          >
            <span>Scroll to discover</span>
            <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

