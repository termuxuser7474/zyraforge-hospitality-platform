import React from "react";
import { SITE_URL, BRAND, buildAbsoluteUrl } from "@/data/brand";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildBreadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.href),
    })),
  };
}

export function buildCaseStudySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${BRAND.fullName} — Portfolio Demonstration`,
    description: BRAND.disclosure,
    url: `${SITE_URL}/portfolio-case-study/`,
    creator: {
      "@type": "Organization",
      name: BRAND.agency.name,
      url: BRAND.agency.url,
    },
  };
}

