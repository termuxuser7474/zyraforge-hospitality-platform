import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, LayoutDashboard, CalendarDays } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { PolicyStrip } from "@/components/ui/PolicyStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { BRAND, ROUTES, formatINR } from "@/data/brand";
import { ROOMS } from "@/data/rooms";
import { DINING_VENUES } from "@/data/dining";
import { EXPERIENCES } from "@/data/experiences";
import { PACKAGES } from "@/data/packages";

export default function HomePage() {
  return (
    <>
      <div className="min-h-[100svh] flex flex-col">
        <HomeHero />
        <PolicyStrip />
      </div>

      {/* Sanctuary Story */}
      <section id="sanctuary-intro" className="py-16 sm:py-20 bg-alabaster scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Fictional Hospitality Concept"
              title="Architectural Calm Along the Shoreline"
              description="Ceyra Bay Coastal Resort & Spa is an original fictional sanctuary created by ZyraForge to demonstrate how luxury hospitality design, interactive reservation engineering, and operational dashboards work together seamlessly."
            />
            <p className="text-[15px] text-driftwood leading-[1.8]">
              Explore six coastal suite and villa categories, three curated dining spaces, botanical spa therapies, oceanfront event venues, a live client-side booking calculator with downloadable receipts, and an interactive admin console — all crafted with fictional illustrative data.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={ROUTES.about} variant="lagoon">About the Sanctuary</Button>
              <Button href={ROUTES.portfolio} variant="outline-lagoon">View Case Study</Button>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-limestone">
              <Image
                src="/images/resort-lagoon.jpg"
                alt="Warm sandstone coastal resort architecture overlooking calm turquoise lagoon"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Suites & Villas Preview */}
      <section className="py-16 sm:py-20 bg-limestone/50 border-y border-limestone-dark/60">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Suites & Villas"
              title="Six Coastal Residences"
              description="Thoughtfully proportioned suites, plunge-pool villas, and multi-bedroom pavilions with illustrative seasonal pricing."
            />
            <Button href={ROUTES.rooms} variant="outline-lagoon" className="self-start md:self-auto">
              Compare All Rooms
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.slice(0, 3).map((room, i) => (
              <Reveal key={room.slug} delay={i * 0.06}>
                <article className="group h-full flex flex-col bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden">
                  <Link href={ROUTES.roomDetail(room.slug)} className="relative aspect-[4/3] overflow-hidden bg-limestone block">
                    <Image src={room.image} alt={room.imageAlt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">
                      {room.category} · {room.sizeSqFt} sq ft
                    </p>
                    <h3 className="font-serif text-2xl text-lagoon-deep mt-1.5">{room.name}</h3>
                    <p className="text-[14px] text-driftwood leading-[1.7] mt-2 flex-1">{room.shortDescription}</p>
                    <div className="mt-5 pt-4 border-t border-limestone-dark/50 flex items-center justify-between gap-3">
                      <span className="font-serif text-xl text-lagoon-deep">
                        {formatINR(room.nightlyRate)}<span className="text-[12px] font-sans text-driftwood"> / night</span>
                      </span>
                      <Link href={ROUTES.roomDetail(room.slug)} className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-lagoon-deep hover:text-brass-dark">
                        Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Packages */}
      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Sample Packages"
              title="Curated Coastal Stays"
              description="Illustrative seasonal packages wired directly into the live demo booking engine."
            />
            <Button href={ROUTES.packages} variant="lagoon" className="self-start md:self-auto">
              All Packages
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PACKAGES.map((pkg) => (
              <article key={pkg.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 bg-limestone text-lagoon-deep rounded-[2px] font-medium">
                    {pkg.badge}
                  </span>
                  <h3 className="font-serif text-2xl text-lagoon-deep mt-3 leading-snug">{pkg.name}</h3>
                  <p className="text-[13px] text-driftwood mt-2 leading-relaxed">{pkg.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-[12px] text-ink/85">
                    {pkg.inclusions.slice(0, 3).map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-4 border-t border-limestone-dark/50 flex justify-between items-center">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-brass-dark font-medium">
                    {pkg.perNightSavingsPct > 0 ? `Save ${pkg.perNightSavingsPct}%` : "Flexible Rate"}
                  </span>
                  <Link href={ROUTES.booking} className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-lagoon-deep hover:text-brass-dark">
                    Select <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Band (Dark Lagoon) */}
      <section className="py-16 sm:py-20 bg-lagoon-deep text-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Culinary Philosophy"
              title="Three Distinct Coastal Tables"
              tone="dark"
            />
            <Button href={ROUTES.dining} variant="outline-ivory" className="self-start md:self-auto">
              Explore Dining
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DINING_VENUES.map((v) => (
              <article key={v.id} className="border border-cream/15 bg-lagoon/50 rounded-[2px] overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] bg-lagoon">
                  <Image src={v.image} alt={v.imageAlt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">{v.setting}</p>
                  <h3 className="font-serif text-2xl text-cream mt-1.5">{v.name}</h3>
                  <p className="text-[13px] text-alabaster/78 leading-relaxed mt-2 flex-1">{v.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences */}
      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Experiences & Wellness"
              title="Days Shaped by Water & Calm"
            />
            <div className="flex gap-3">
              <Button href={ROUTES.experiences} variant="outline-lagoon">Activities</Button>
              <Button href={ROUTES.spa} variant="lagoon">Spa Rituals</Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCES.slice(0, 3).map((exp) => (
              <article key={exp.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden">
                <div className="relative aspect-[16/10] bg-limestone">
                  <Image src={exp.image} alt={exp.imageAlt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">{exp.category} · {exp.duration}</p>
                  <h3 className="font-serif text-2xl text-lagoon-deep mt-1.5">{exp.title}</h3>
                  <p className="text-[13px] text-driftwood leading-relaxed mt-2">{exp.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ZyraForge Full-Stack Showcase Band */}
      <section className="py-16 sm:py-20 bg-limestone/60 border-y border-limestone-dark/60">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-8 sm:p-10 space-y-4">
            <CalendarDays className="w-7 h-7 text-brass-dark" aria-hidden="true" />
            <h2 className="font-serif text-3xl text-lagoon-deep">Interactive Booking Calculator</h2>
            <p className="text-[14px] text-driftwood leading-relaxed">
              Test live date selection, guest capacity checks, dynamic INR package &amp; add-on calculations, GST summaries, sample confirmations, and downloadable receipts.
            </p>
            <Button href={ROUTES.booking} variant="lagoon">Launch Booking Demo</Button>
          </div>
          <div className="bg-lagoon text-alabaster rounded-[2px] p-8 sm:p-10 space-y-4">
            <LayoutDashboard className="w-7 h-7 text-champagne" aria-hidden="true" />
            <h2 className="font-serif text-3xl text-cream">Hospitality Admin Console</h2>
            <p className="text-[14px] text-alabaster/80 leading-relaxed">
              Explore a 10-module simulated dashboard featuring revenue charts, occupancy tracking, room inventory controls, enquiry workflows, and dining menu editing.
            </p>
            <Button href={ROUTES.admin} variant="brass">Open Admin Demo</Button>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 sm:py-20 bg-alabaster">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <SectionHeading eyebrow="Visual Archive" title="Licensed Coastal Photography" />
            <Button href={ROUTES.gallery} variant="outline-lagoon">Full Gallery</Button>
          </div>
          <GalleryGrid showFilters={false} limit={6} />
        </div>
      </section>

      {/* Closing Disclosure CTA */}
      <section className="py-16 bg-lagoon text-cream">
        <div className="max-w-3xl mx-auto px-5 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">{BRAND.agency.credit}</p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
            Ready to Commission a Custom Hospitality Platform?
          </h2>
          <p className="text-[15px] text-alabaster/80 leading-relaxed">{BRAND.disclosure}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button href={ROUTES.portfolio} variant="brass">Read Portfolio Case Study</Button>
            <Button href={ROUTES.contact} variant="outline-ivory">Test Enquiry Workflows</Button>
          </div>
        </div>
      </section>
    </>
  );
}

