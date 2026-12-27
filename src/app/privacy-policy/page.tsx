import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BRAND, ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy (Demo Sample)",
  description: "Sample privacy policy explaining local-only demo behavior for the fictional Ceyra Bay ZyraForge portfolio website.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-28 pb-16 bg-alabaster">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-7">
        <Breadcrumbs tone="light" items={[{ name: "Home", href: ROUTES.home }, { name: "Privacy Policy", href: ROUTES.privacy }]} />
        <header className="pb-6 border-b border-limestone-dark/70 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">Sample Legal Document</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-lagoon-deep">Privacy Policy</h1>
        </header>
        <div className="space-y-5 text-[15px] text-driftwood leading-[1.8]">
          <p>{BRAND.disclosure}</p>
          <p><strong className="text-lagoon-deep">Zero External Data Collection:</strong> Entries inside the booking simulator, enquiry desk, and admin dashboard remain exclusively in local browser state and reset on reload. No cookies, analytics trackers, payment processors, or email relays are active.</p>
          <p><strong className="text-lagoon-deep">Production Deployment Note:</strong> Any commercial resort adopting this architecture must replace this sample document with a jurisdiction-compliant privacy policy drafted by legal counsel.</p>
        </div>
      </div>
    </section>
  );
}

