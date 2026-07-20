import { describe, expect, it } from "vitest";
import { infoRoutes } from "@/config/routes";
import { generators } from "@/features/generators/catalog/generatorCatalog";
import sitemap, { sitemapEntries } from "./sitemap";

describe("sitemap", () => {
  it("includes indexable content with an explicit modification date", () => {
    const entries = sitemap();

    expect(entries).toHaveLength(generators.length + 4);
    expect(entries.every(({ lastModified }) => lastModified)).toBe(true);
    expect(sitemapEntries).toEqual(
      expect.arrayContaining(
        generators.map(({ path, contentUpdated }) => ({
          path,
          contentUpdated,
        })),
      ),
    );
  });

  it("deliberately excludes noindex contact and legal routes", () => {
    const paths = sitemapEntries.map(({ path }) => path);

    expect(paths).not.toContain(infoRoutes.contact);
    expect(paths).not.toContain(infoRoutes.privacy);
    expect(paths).not.toContain(infoRoutes.terms);
  });
});
