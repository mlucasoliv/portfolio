import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data";

// O site é uma página só: as antigas /about, /experience, /skills e /contact
// redirecionam para as seções da home (next.config.mjs).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
