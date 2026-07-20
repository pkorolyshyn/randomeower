export default class GeneratorPage {
  constructor(page, generator) {
    this.page = page;
    this.generator = generator;
    this.generateButton = page.getByTestId(`generate-${generator.id}-btn`);
  }

  async open() {
    await this.page.goto(this.generator.path, {
      waitUntil: "domcontentloaded",
    });
  }

  async generate() {
    await this.generateButton.click();
  }

  async generateInNewPage() {
    const newPagePromise = this.page.waitForEvent("popup");
    await this.generate();
    return newPagePromise;
  }

  result(testId) {
    return this.page.getByTestId(testId);
  }
}
