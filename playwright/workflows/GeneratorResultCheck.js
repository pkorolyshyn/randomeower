import { expect, test } from "@playwright/test";
import GeneratorPage from "../pages/GeneratorPage";

const EXTERNAL_URL = /^https?:\/\/.+/;
const MAX_GENERATION_ATTEMPTS = 3;

export default class GeneratorResultCheck {
  constructor(page) {
    this.page = page;
  }

  async verify(generatorDefinition) {
    const generatorPage = new GeneratorPage(this.page, generatorDefinition);

    await test.step(`Open ${generatorDefinition.name}`, async () => {
      await generatorPage.open();
      await expect(generatorPage.generateButton).toBeVisible();
    });

    await expect(generatorPage.generateButton).toBeEnabled();

    if (generatorDefinition.resultMode === "new-page") {
      await this.verifyNewPageResult(generatorPage);
      return;
    }

    await test.step("Generate and verify the result", async () => {
      if (generatorDefinition.expectResultChange) {
        await this.verifyChangedResults(
          generatorPage,
          generatorDefinition.results,
        );
        return;
      }

      await generatorPage.generate();

      for (const result of generatorDefinition.results) {
        await this.verifyResult(generatorPage.result(result.testId), result);
      }
    });
  }

  async verifyChangedResults(generatorPage, results) {
    for (const result of results) {
      await this.verifyResult(generatorPage.result(result.testId), result);
    }

    const previousValues = await this.readResults(generatorPage, results);
    let currentValues = previousValues;

    for (let attempt = 0; attempt < MAX_GENERATION_ATTEMPTS; attempt += 1) {
      await generatorPage.generate();

      for (const result of results) {
        await this.verifyResult(generatorPage.result(result.testId), result);
      }

      currentValues = await this.readResults(generatorPage, results);

      if (
        currentValues.every(
          (value, resultIndex) => value !== previousValues[resultIndex],
        )
      ) {
        return;
      }
    }

    for (const [resultIndex, result] of results.entries()) {
      expect(
        currentValues[resultIndex],
        `${result.testId} did not change after ${MAX_GENERATION_ATTEMPTS} attempts`,
      ).not.toBe(previousValues[resultIndex]);
    }
  }

  async readResults(generatorPage, results) {
    return Promise.all(
      results.map((result) => {
        const locator = generatorPage.result(result.testId);

        return result.kind === "source"
          ? locator.getAttribute(result.attribute)
          : locator.textContent();
      }),
    );
  }

  async verifyNewPageResult(generatorPage) {
    await test.step("Generate and verify the opened website", async () => {
      const generatedPage = await generatorPage.generateInNewPage();

      try {
        await expect(generatedPage).toHaveURL(EXTERNAL_URL);
      } finally {
        if (!generatedPage.isClosed()) {
          await generatedPage.close();
        }
      }
    });
  }

  async verifyResult(locator, result) {
    await expect(locator).toBeVisible();

    if (result.kind === "source") {
      await expect(locator).toHaveAttribute(result.attribute, EXTERNAL_URL);
      return;
    }

    await expect(locator).not.toHaveText(/^\s*$/);
  }
}
