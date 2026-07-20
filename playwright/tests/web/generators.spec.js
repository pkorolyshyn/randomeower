import { test } from "../../fixtures/generator.fixture";
import { generators } from "../../test-data/generators";

test.describe("Generator health checks", () => {
  for (const generator of generators) {
    test(`${generator.name} produces a result`, async ({
      generatorResultCheck,
    }) => {
      await generatorResultCheck.verify(generator);
    });
  }
});
