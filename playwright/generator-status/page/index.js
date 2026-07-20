const overallStatus = document.querySelector("#overallStatus");
const healthyCount = document.querySelector("#healthyCount");
const medianDuration = document.querySelector("#medianDuration");
const lastCheck = document.querySelector("#lastCheck");
const checkedAt = document.querySelector("#checkedAt");
const checkCount = document.querySelector("#checkCount");
const generatorRows = document.querySelector("#generatorRows");
const workflowLink = document.querySelector("#workflowLink");

function formatDuration(durationMs) {
  if (!durationMs) {
    return "\u2014";
  }

  return durationMs < 1_000
    ? `${durationMs} ms`
    : `${(durationMs / 1_000).toFixed(1)} s`;
}

function formatRelativeTime(date) {
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - date.getTime()) / 60_000),
  );

  if (minutes < 1) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);
  return hours < 48 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
}

function calculateMedian(values) {
  if (!values.length) {
    return 0;
  }

  const sortedValues = [...values].sort((first, second) => first - second);
  const middleIndex = Math.floor(sortedValues.length / 2);

  if (sortedValues.length % 2) {
    return sortedValues[middleIndex];
  }

  return Math.round(
    (sortedValues[middleIndex - 1] + sortedValues[middleIndex]) / 2,
  );
}

function createCell(className) {
  const cell = document.createElement("td");
  cell.className = className;
  return cell;
}

function createGeneratorRow(generator) {
  const row = document.createElement("tr");
  const nameCell = createCell("generator-name-cell");
  const statusCell = createCell("generator-status-cell");
  const durationCell = createCell("generator-duration-cell duration");
  const linkCell = createCell("generator-link-cell");
  const name = document.createElement("span");
  const status = document.createElement("span");
  const statusDot = document.createElement("span");
  const link = document.createElement("a");
  const isHealthy = generator.status === "healthy";

  row.className = "generator-row";
  name.className = "generator-name";
  name.textContent = generator.name;
  nameCell.append(name);

  if (!isHealthy && generator.error) {
    const error = document.createElement("p");
    error.className = "generator-error";
    error.textContent = generator.error;
    nameCell.append(error);
  }

  status.className = `generator-status ${isHealthy ? "healthy" : "down"}`;
  statusDot.className = "status-dot";
  statusDot.setAttribute("aria-hidden", "true");
  status.append(statusDot, isHealthy ? "Healthy" : "Down");
  statusCell.append(status);

  durationCell.textContent = formatDuration(generator.durationMs);

  link.className = "generator-link";
  link.href = generator.url;
  link.textContent = "Open";
  linkCell.append(link);

  row.append(nameCell, statusCell, durationCell, linkCell);
  return row;
}

function renderStatusPage(report) {
  const reportDate = new Date(report.checkedAt);
  const healthyGenerators = report.generators.filter(
    (generator) => generator.status === "healthy",
  );
  const healthyDurations = healthyGenerators
    .map((generator) => generator.durationMs)
    .filter(Boolean);
  const downCount = report.generators.length - healthyGenerators.length;
  const sortedGenerators = [...report.generators].sort(
    (first, second) =>
      Number(first.status === "healthy") - Number(second.status === "healthy"),
  );

  overallStatus.textContent = downCount
    ? `${downCount} unavailable`
    : "All good";
  overallStatus.className = downCount ? "down" : "healthy";
  healthyCount.textContent = `${healthyGenerators.length} of ${report.generators.length}`;
  medianDuration.textContent = formatDuration(
    calculateMedian(healthyDurations),
  );
  lastCheck.textContent = formatRelativeTime(reportDate);
  checkedAt.textContent = reportDate.toLocaleString();
  checkCount.textContent = `${report.generators.length} checks`;
  generatorRows.replaceChildren(...sortedGenerators.map(createGeneratorRow));

  if (report.workflowUrl) {
    workflowLink.href = report.workflowUrl;
    workflowLink.hidden = false;
  }
}

async function loadStatusReport() {
  try {
    const response = await fetch("./status.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("The status report could not be loaded.");
    }

    const report = await response.json();

    if (!Array.isArray(report.generators)) {
      throw new Error("The status report is invalid.");
    }

    renderStatusPage(report);
  } catch {
    const row = document.createElement("tr");
    const error = document.createElement("td");

    error.className = "load-error";
    error.colSpan = 4;
    error.textContent = "The latest status report could not be loaded.";
    row.append(error);
    generatorRows.replaceChildren(row);
    overallStatus.textContent = "Unavailable";
    overallStatus.className = "down";
    checkedAt.textContent = "No current report";
  }
}

loadStatusReport();
