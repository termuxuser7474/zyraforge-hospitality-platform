import type { MetadataRoute } from "next";

/**
 * Search Indexing Policy:
 * Allow crawlers to index the ZyraForge portfolio case study while restricting
 * fictional booking, admin, and resort demo pages from misleading real travellers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/portfolio-case-study/",
        disallow: [
          "/admin/",
          "/booking/",
          "/rooms/",
          "/dining/",
          "/spa/",
          "/contact/",
        ],
      },
    ],
  };
}

