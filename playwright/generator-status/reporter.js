import * as fileSystem from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { stripVTControlCharacters } from "node:util";
import { fileURLToPath } from "node:url";
import { generators } from "../test-data/generators.js";

const playwrightDirectory = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
);
const statusReportPath = resolve(
  playwrightDirectory,
  process.env.GENERATOR_STATUS_REPORT_PATH ||
    "generator-status/report/status.json",
);
const generatorByTestTitle = new Map(
  generators.map((generator) => [
    `${generator.name} produces a result`,
    generator,
  ]),
);

function formatError(error) {
  const message = error?.message || "The generator check failed.";

  return stripVTControlCharacters(message)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 240);
}

function getWorkflowUrl() {
  const repository = process.env.GITHUB_REPOSITORY;
  const runId = process.env.GITHUB_RUN_ID;

  if (!repository || !runId) {
    return null;
  }

  return `https://github.com/${repository}/actions/runs/${runId}`;
}

export default class GeneratorStatusReporter {
  resultsByGeneratorId = new Map();

  onTestEnd(test, result) {
    const generator = generatorByTestTitle.get(test.title);

    if (!generator) {
      return;
    }

    const passed = result.status === "passed";

    this.resultsByGeneratorId.set(generator.id, {
      status: passed ? "healthy" : "down",
      durationMs: Math.round(result.duration || 0),
      error: passed ? null : formatError(result.error || result.errors?.[0]),
    });
  }

  async onEnd() {
    const baseUrl =
      process.env.PLAYWRIGHT_BASE_URL || "https://www.randomeower.com/";
    const report = {
      checkedAt: new Date().toISOString(),
      workflowUrl: getWorkflowUrl(),
      generators: generators.map((generator) => ({
        id: generator.id,
        name: generator.name,
        url: new URL(generator.path, baseUrl).toString(),
        ...(this.resultsByGeneratorId.get(generator.id) || {
          status: "down",
          durationMs: 0,
          error: "The generator check did not complete.",
        }),
      })),
    };

    await fileSystem.mkdir(dirname(statusReportPath), { recursive: true });
    await fileSystem.writeFile(
      statusReportPath,
      `${JSON.stringify(report, null, 2)}\n`,
    );
  }

  printsToStdio() {
    return false;
  }
}
