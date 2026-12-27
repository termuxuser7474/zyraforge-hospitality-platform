import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: { name: string; href: string }[];
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="mb-3.5">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] ${
            isDark ? "text-alabaster/85" : "text-driftwood"
          }`}
        >
          {items.map((item, idx) => {
            const last = idx === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {last ? (
                  <span
                    aria-current="page"
                    className={isDark ? "text-champagne font-medium" : "text-lagoon font-medium"}
                  >
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={item.href}
                      className={`transition-colors ${isDark ? "hover:text-cream" : "hover:text-lagoon"}`}
                    >
                      {item.name}
                    </Link>
                    <ChevronRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

