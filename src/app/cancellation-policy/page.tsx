import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BRAND, ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Cancellation Policy (Demo Sample)",
  description: "Sample cancellation and refund schedule illustrating luxury hospitality reservation terms.",
};

export default function CancellationPolicyPage() {
  return (
    <section className="pt-28 pb-16 bg-alabaster">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-7">
        <Breadcrumbs tone="light" items={[{ name: "Home", href: ROUTES.home }, { name: "Cancellation Policy", href: ROUTES.cancellation }]} />
        <header className="pb-6 border-b border-limestone-dark/70 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">Sample Legal Document</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-lagoon-deep">Cancellation Policy</h1>
        </header>
        <div className="space-y-5 text-[15px] text-driftwood leading-[1.8]">
          <p>{BRAND.disclosure}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-lagoon-deep">7+ Days Prior (Sample):</strong> Complimentary modification or full refund.</li>
            <li><strong className="text-lagoon-deep">3–6 Days Prior (Sample):</strong> One-night illustrative retention; balance refunded.</li>
            <li><strong className="text-lagoon-deep">Within 48 Hours (Sample):</strong> Non-refundable demo reservation estimate.</li>
          </ul>
          <p>Since no real payments are collected on this portfolio site, no cancellation charges ever apply.</p>
        </div>
      </div>
    </section>
  );
}

