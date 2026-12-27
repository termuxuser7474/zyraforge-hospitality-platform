import type { Metadata } from "next";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildCaseStudySchema } from "@/components/seo/JsonLd";
import { BRAND, ROUTES, buildAbsoluteUrl } from "@/data/brand";

export const metadata: Metadata = {
  title: "Portfolio Case Study — Luxury Hospitality Platform Demo",
  description:
    "Explore how ZyraForge designed and built Ceyra Bay Coastal Resort & Spa — a fictional full-stack hospitality portfolio showcase featuring booking calculation, enquiry workflows, and an admin console.",
  // Explicitly indexable when published as a ZyraForge portfolio case study.
  robots: { index: true, follow: true },
  alternates: { canonical: buildAbsoluteUrl(ROUTES.portfolio) },
};

const HIGHLIGHTS = [
  {
    title: "Project Overview",
    body: "A self-contained fictional luxury resort website created by ZyraForge to demonstrate modern hospitality UX, editorial visual design, client-side booking calculation, and operational dashboard interfaces — completely independent of any real hotel brand.",
  },
  {
    title: "Business Challenges Addressed",
    body: "Replaces cluttered template sites and fragmented inquiry forms with clear visual hierarchy, transparent room comparison, instant pricing previews, structured event/wedding intake, and a calm mobile-first experience.",
  },
  {
    title: "Design Approach",
    body: "Anchored in deep lagoon slate (#0E2A32), sunlit alabaster (#F8F5EF), limestone sand (#ECE4D6), and brushed terracotta brass (#B97343), paired with Cormorant Garamond display typography and Plus Jakarta Sans UI copy.",
  },
  {
    title: "Technology Stack",
    body: "Next.js 15 App Router, React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion (reduced-motion aware), Lucide icons, native <dialog> lightbox/drawer patterns, and Next.js AVIF/WebP image optimization.",
  },
  {
    title: "Booking & Enquiry Workflows",
    body: "Live date validation, adult/child capacity enforcement, package discount modifiers, per-stay/per-guest add-ons, illustrative GST totals, confirmation reference generation, downloadable text receipts, and 7 enquiry workflows with an offline WhatsApp preview.",
  },
  {
    title: "Admin Dashboard Capabilities",
    body: "A 10-module simulated hospitality console covering KPI overviews, monthly revenue and occupancy visualizations, booking status cycling, room inventory counters, enquiry tracking, package rate editing, dining menu additions, event halls, gallery previews, and demo settings.",
  },
];

const CUSTOMISATIONS = [
  "PostgreSQL, Supabase, or Cloud Firestore persistence with real-time room locking",
  "Razorpay or Stripe checkout integration with webhooks and GST invoice PDFs",
  "Role-based admin authentication (Owner, Front Desk, Events Manager, Chef)",
  "Automated email, SMS, and WhatsApp Business API notifications",
  "Channel manager & OTA inventory sync (Booking.com, Agoda, MakeMyTrip)",
  "Headless CMS integration (Sanity / Strapi) for self-serve seasonal updates",
];

export default function PortfolioCaseStudyPage() {
  return (
    <>
      <JsonLd data={buildCaseStudySchema()} />
      <PageHero
        eyebrow={`${BRAND.agency.name} Portfolio Showcase`}
        title="Hospitality Platform Case Study"
        description={BRAND.disclosure}
        image="/images/resort-lagoon.jpg"
        imageAlt="Warm sandstone coastal resort architecture reflecting over a turquoise lagoon"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Portfolio Case Study", href: ROUTES.portfolio }]}
        actions={
          <>
            <Button href={ROUTES.booking} variant="brass" className="w-full sm:w-auto">
              Test Booking Demo
            </Button>
            <Button href={ROUTES.admin} variant="outline-ivory" className="w-full sm:w-auto bg-lagoon-deep/25">
              Explore Admin Demo
            </Button>
            <Button href={BRAND.agency.url} external variant="outline-ivory" className="w-full sm:w-auto bg-lagoon-deep/25">
              Visit ZyraForge <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </>
        }
      />

      <section id="case-study-details" className="py-16 sm:py-20 bg-alabaster scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((h) => (
              <article key={h.title} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-7 space-y-2.5">
                <h2 className="font-serif text-2xl text-lagoon-deep">{h.title}</h2>
                <p className="text-[14px] text-driftwood leading-[1.75]">{h.body}</p>
              </article>
            ))}
          </div>

          <div className="bg-lagoon text-alabaster rounded-[2px] p-8 sm:p-10 space-y-5">
            <h2 className="font-serif text-3xl text-cream">Available Production Customisations</h2>
            <p className="text-[14px] text-alabaster/80">
              All client-side simulations in this showcase can be wired to production infrastructure tailored to a real resort property:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px]">
              {CUSTOMISATIONS.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

