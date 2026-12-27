import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BRAND, ROUTES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions (Demo Sample)",
  description: "Sample terms and conditions for the fictional Ceyra Bay Coastal Resort portfolio demonstration.",
};

export default function TermsPage() {
  return (
    <section className="pt-28 pb-16 bg-alabaster">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-7">
        <Breadcrumbs tone="light" items={[{ name: "Home", href: ROUTES.home }, { name: "Terms & Conditions", href: ROUTES.terms }]} />
        <header className="pb-6 border-b border-limestone-dark/70 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">Sample Legal Document</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-lagoon-deep">Terms &amp; Conditions</h1>
        </header>
        <div className="space-y-5 text-[15px] text-driftwood leading-[1.8]">
          <p>{BRAND.disclosure}</p>
          <p><strong className="text-lagoon-deep">Non-Binding Estimates:</strong> All displayed nightly room rates, GST figures, availability counts, spa prices, and downloadable sample receipts are purely illustrative and create no contractual obligation or real reservation.</p>
          <p><strong className="text-lagoon-deep">Stock Media Attribution:</strong> All photography is verified Creative Commons / CC0 stock imagery documented in <code>MEDIA_LICENSES.md</code>.</p>
        </div>
      </div>
    </section>
  );
}

