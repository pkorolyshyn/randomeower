import { infoRoutes } from "@/config/routes";
import { absoluteUrl } from "@/config/site";
import { generators } from "@/features/generators/catalog/generatorCatalog";

const staticPages = [
  { path: infoRoutes.home, contentUpdated: "2026-07-10" },
  { path: infoRoutes.generators, contentUpdated: "2026-07-09" },
  { path: infoRoutes.about, contentUpdated: "2026-07-08" },
  { path: infoRoutes.faq, contentUpdated: "2026-07-08" },
];

// Contact, privacy, and terms are intentionally omitted because they are noindex.
export const sitemapEntries = Object.freeze([
  ...staticPages,
  ...generators.map(({ path, contentUpdated }) => ({
    path,
    contentUpdated,
  })),
]);

export default function sitemap() {
  return sitemapEntries.map(({ path, contentUpdated }) => ({
    url: absoluteUrl(path),
    lastModified: contentUpdated,
  }));
}
