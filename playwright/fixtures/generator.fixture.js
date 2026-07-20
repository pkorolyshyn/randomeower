import { test as base } from "@playwright/test";
import GeneratorResultCheck from "../workflows/GeneratorResultCheck";

export const test = base.extend({
  generatorResultCheck: async ({ page }, provide) => {
    await provide(new GeneratorResultCheck(page));
  },
});

export { expect } from "@playwright/test";
