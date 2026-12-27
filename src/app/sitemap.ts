import type { MetadataRoute } from "next";
import { buildAbsoluteUrl, ROUTES } from "@/data/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: buildAbsoluteUrl(ROUTES.portfolio),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}

