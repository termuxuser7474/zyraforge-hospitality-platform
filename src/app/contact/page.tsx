import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { BRAND, ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Contact & Enquiries (Demo)",
  description: "Test seven simulated hospitality enquiry workflows including weddings, corporate outings, dining, spa appointments, and WhatsApp message preview.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Concierge & Event Desk"
        title="Contact & Business Enquiries"
        description="Test simulated enquiry workflows for weddings, corporate offsites, group stays, dining, and spa appointments — plus a safe offline WhatsApp message preview."
        image="/images/beach-sunset.jpg"
        imageAlt="Sunset view across coastal bay framed by palms"
        breadcrumbs={[{ name: "Home", href: ROUTES.home }, { name: "Contact", href: ROUTES.contact }]}
        actions={<Button href="#enquiry-desk" variant="brass">Open Enquiry Form</Button>}
      />

      <section id="enquiry-desk" className="py-16 sm:py-20 bg-alabaster scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-7 sm:p-8 space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">Fictional Directory</p>
                <h2 className="font-serif text-3xl text-lagoon-deep mt-1">Illustrative Contact Details</h2>
              </div>
              <div className="flex items-start gap-3 text-[14px]">
                <MapPin className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Demo Address</p>
                  <p className="mt-0.5">{BRAND.address.formatted}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-[14px] pt-3 border-t border-limestone-dark/50">
                <Phone className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Demo Desk Lines</p>
                  <p className="mt-0.5">{BRAND.phoneDisplay}</p>
                  <p>{BRAND.phoneEventsDisplay}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-[14px] pt-3 border-t border-limestone-dark/50">
                <Mail className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-driftwood">RFC 2606 Non-Deliverable Email</p>
                  <p className="mt-0.5 break-all">{BRAND.email}</p>
                  <p className="break-all">{BRAND.eventsEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-[14px] pt-3 border-t border-limestone-dark/50">
                <Clock className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Illustrative Hours</p>
                  <p className="mt-0.5">24-Hour Concierge · Check-in 2:00 PM / Out 11:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-[13px] pt-3 border-t border-limestone-dark/50 text-driftwood">
                <ShieldCheck className="w-5 h-5 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                <p>No live Google Maps embed or real contact endpoint is connected in this fictional demo.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

