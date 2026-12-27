"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { BRAND, ROUTES } from "@/data/brand";

export function Footer() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/admin")) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-lagoon to-lagoon-deep text-alabaster border-t border-brass/25">
      <div
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10"
        style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-cream/12">
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-3xl text-cream tracking-[0.04em] leading-none">
                {BRAND.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.26em] text-champagne mt-2">
                Coastal Resort &amp; Spa · Fictional Demo
              </p>
            </div>
            <p className="text-[14px] leading-[1.75] text-alabaster/78 max-w-sm">
              {BRAND.disclosure}
            </p>
            <p className="text-[12px] text-champagne/90">{BRAND.socialHandle} (illustrative handle)</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-champagne mb-4">
              Sanctuary
            </h2>
            <ul className="space-y-2.5 text-[14px] text-alabaster/80">
              <li><Link href={ROUTES.about} className="hover:text-champagne transition-colors">About the Resort</Link></li>
              <li><Link href={ROUTES.rooms} className="hover:text-champagne transition-colors">Rooms &amp; Suites</Link></li>
              <li><Link href={ROUTES.dining} className="hover:text-champagne transition-colors">Dining</Link></li>
              <li><Link href={ROUTES.experiences} className="hover:text-champagne transition-colors">Experiences</Link></li>
              <li><Link href={ROUTES.spa} className="hover:text-champagne transition-colors">Spa &amp; Wellness</Link></li>
              <li><Link href={ROUTES.gallery} className="hover:text-champagne transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-champagne mb-4">
              Plan &amp; Explore
            </h2>
            <ul className="space-y-2.5 text-[14px] text-alabaster/80">
              <li><Link href={ROUTES.booking} className="hover:text-champagne transition-colors">Booking Calculator (Demo)</Link></li>
              <li><Link href={ROUTES.packages} className="hover:text-champagne transition-colors">Packages &amp; Offers</Link></li>
              <li><Link href={ROUTES.weddings} className="hover:text-champagne transition-colors">Weddings &amp; Celebrations</Link></li>
              <li><Link href={ROUTES.corporate} className="hover:text-champagne transition-colors">Corporate Events</Link></li>
              <li><Link href={ROUTES.faq} className="hover:text-champagne transition-colors">FAQs</Link></li>
              <li><Link href={ROUTES.admin} className="hover:text-champagne transition-colors">Admin Dashboard Demo</Link></li>
              <li><Link href={ROUTES.portfolio} className="hover:text-champagne transition-colors">Portfolio Case Study</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5 text-[14px] text-alabaster/80">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-champagne mb-4">
              Demo Contact
            </h2>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-champagne shrink-0 mt-1" aria-hidden="true" />
              <span>{BRAND.address.formatted}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-champagne shrink-0" aria-hidden="true" />
              <span>{BRAND.phoneDisplay}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-champagne shrink-0" aria-hidden="true" />
              <span className="break-all">{BRAND.email}</span>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[12px] text-alabaster/60">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {year} {BRAND.fullName} (Fictional)</span>
            <Link href={ROUTES.privacy} className="hover:text-alabaster transition-colors">Privacy Policy</Link>
            <Link href={ROUTES.terms} className="hover:text-alabaster transition-colors">Terms</Link>
            <Link href={ROUTES.cancellation} className="hover:text-alabaster transition-colors">Cancellation Policy</Link>
          </div>
          <a
            href={BRAND.agency.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] text-champagne hover:text-cream transition-colors font-medium"
          >
            {BRAND.agency.credit}
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

