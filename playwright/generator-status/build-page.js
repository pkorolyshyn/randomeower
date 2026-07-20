import * as fileSystem from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { generators } from "../test-data/generators.js";

const generatorStatusDirectory = dirname(fileURLToPath(import.meta.url));
const playwrightDirectory = resolve(generatorStatusDirectory, "..");
const pageSourceDirectory = join(generatorStatusDirectory, "page");
const outputDirectory = join(generatorStatusDirectory, "dist");
const statusReportPath = resolve(
  playwrightDirectory,
  process.env.GENERATOR_STATUS_REPORT_PATH ||
    "generator-status/report/status.json",
);
const pageFileNames = ["index.html", "styles.css", "index.js"];

function createFallbackReport() {
  const baseUrl =
    process.env.PLAYWRIGHT_BASE_URL || "https://www.randomeower.com/";

  return {
    checkedAt: new Date().toISOString(),
    workflowUrl: null,
    generators: generators.map((generator) => ({
      id: generator.id,
      name: generator.name,
      url: new URL(generator.path, baseUrl).toString(),
      status: "down",
      durationMs: 0,
      error: "The generator check did not complete.",
    })),
  };
}

async function loadStatusReport() {
  try {
    const contents = await fileSystem.readFile(statusReportPath, "utf8");
    return JSON.parse(contents);
  } catch (error) {
    if (error.code === "ENOENT") {
      return createFallbackReport();
    }

    throw error;
  }
}

function validateStatusReport(report) {
  if (!Array.isArray(report?.generators)) {
    throw new Error("The generator status report is invalid.");
  }

  const reportedGeneratorIds = new Set(
    report.generators.map((generator) => generator.id),
  );
  const missingGeneratorIds = generators
    .filter((generator) => !reportedGeneratorIds.has(generator.id))
    .map((generator) => generator.id);

  if (missingGeneratorIds.length) {
    throw new Error(
      `The generator status report is missing: ${missingGeneratorIds.join(", ")}`,
    );
  }
}

async function prepareOutputDirectory() {
  if (!outputDirectory.startsWith(`${generatorStatusDirectory}${sep}`)) {
    throw new Error("The output directory must stay inside generator-status.");
  }

  await fileSystem.rm(outputDirectory, { recursive: true, force: true });
  await fileSystem.mkdir(outputDirectory, { recursive: true });
}

async function copyPageSource() {
  await Promise.all(
    pageFileNames.map((fileName) =>
      fileSystem.copyFile(
        join(pageSourceDirectory, fileName),
        join(outputDirectory, fileName),
      ),
    ),
  );
}

const report = await loadStatusReport();
validateStatusReport(report);
await prepareOutputDirectory();
await copyPageSource();
await fileSystem.writeFile(
  join(outputDirectory, "status.json"),
  `${JSON.stringify(report, null, 2)}\n`,
);
await fileSystem.writeFile(join(outputDirectory, ".nojekyll"), "");

const healthyCount = report.generators.filter(
  (generator) => generator.status === "healthy",
).length;

console.log(
  `Prepared generator status page: ${healthyCount}/${report.generators.length} healthy`,
);
