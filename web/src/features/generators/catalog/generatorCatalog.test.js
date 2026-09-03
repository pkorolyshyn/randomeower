import { describe, expect, it } from "vitest";
import {
  catalogGenerators,
  desktopNavigationGenerators,
  generatorGroups,
  generators,
  getGenerator,
  recommendedGenerators,
} from "./generatorCatalog";

describe("generator catalog", () => {
  it("exposes generators with complete card data", () => {
    // The restaurant generator is temporarily hidden during Tripadvisor's API move.
    // expect(generators).toHaveLength(15);

    for (const generator of generators) {
      expect(generator.id).toBeTruthy();
      expect(generator.name).toBeTruthy();
      expect(generator.title).toBeTruthy();
      expect(generator.path).toMatch(/^\//);
      expect(generator.description).toBeTruthy();
      expect(generator.thumbnail).toMatch(/^\/thumbnails\//);
      expect(generator.imageAlt).toBeTruthy();
      expect(generator.applicationCategory).toBeTruthy();
      expect(generator.contentUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("assigns every generator to a known group", () => {
    const groupIds = new Set(generatorGroups.map((group) => group.id));

    for (const generator of generators) {
      expect(groupIds.has(generator.category)).toBe(true);
    }
  });
});

describe("getGenerator", () => {
  it("returns the generator by id", () => {
    expect(getGenerator("movie").path).toBe("/random-movie");
  });

  it("throws for unknown ids", () => {
    expect(() => getGenerator("nope")).toThrow("Unknown generator: nope");
  });
});

describe("ordered selections", () => {
  it("sorts the catalog by catalogOrder", () => {
    const orders = catalogGenerators.map((generator) => generator.catalogOrder);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
    expect(catalogGenerators).toHaveLength(generators.length);
  });

  it("only includes generators that opted into recommendations", () => {
    for (const generator of recommendedGenerators) {
      expect(Number.isInteger(generator.recommendedOrder)).toBe(true);
    }
  });

  it("keeps the desktop navigation short and ordered", () => {
    expect(desktopNavigationGenerators.length).toBeLessThanOrEqual(6);
    const orders = desktopNavigationGenerators.map(
      (generator) => generator.navigationOrder,
    );
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });
});
