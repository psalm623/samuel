import type { MetadataRoute } from "next";
import { site } from "./data";
import { listPosts, listSlugs } from "./lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, priority: 1 },
    { url: `${site}/blog`, priority: 0.7 },
    { url: `${site}/cv`, priority: 0.6 },
    ...listSlugs("work").map(s => ({ url: `${site}/work/${s}`, priority: 0.8 })),
    ...listPosts().map(p => ({ url: `${site}/blog/${p.slug}`, lastModified: p.meta.date, priority: 0.6 })),
  ];
}
