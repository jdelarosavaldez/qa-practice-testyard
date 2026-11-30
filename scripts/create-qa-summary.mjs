import { mkdir, readFile, writeFile } from "node:fs/promises";

const reportPath = "test-results/playwright-results.json";
const outputPath = "qa-summary/latest.json";
const safeString = (value, maxLength) => typeof value === "string"
  ? value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength)
  : "";
const safeCount = (value) => Number.isInteger(value) && value >= 0 ? value : null;

let report = null;
try {
  report = JSON.parse(await readFile(reportPath, "utf8"));
} catch {
  // An infrastructure failure can happen before Playwright writes its JSON report.
}

function collectCases(suites, cases = []) {
  if (!Array.isArray(suites)) return cases;
  for (const suite of suites) {
    for (const spec of suite?.specs || []) {
      const rawTitle = safeString(spec?.title, 240);
      const idMatch = rawTitle.match(/^(TC-(?:UI|API)-\d{3})\s*\|\s*(.+)$/);
      for (const test of spec?.tests || []) {
        const status = ["expected", "unexpected", "skipped", "flaky"].includes(test?.status)
          ? ({ expected: "passed", unexpected: "failed" })[test.status] || test.status
          : "failed";
        const results = Array.isArray(test?.results) ? test.results : [];
        const durationMs = results.reduce((total, result) =>
          total + (Number.isFinite(result?.duration) && result.duration >= 0 ? result.duration : 0), 0);
        cases.push({
          caseId: idMatch?.[1] || null,
          title: safeString(idMatch?.[2] || rawTitle, 180),
          status,
          durationMs: Math.round(durationMs),
        });
      }
    }
    collectCases(suite?.suites, cases);
  }
  return cases;
}

const allCases = collectCases(report?.suites);
const stats = report?.stats;
const cases = allCases.slice(0, 100);
const outcome = process.env.QA_WORKFLOW_RESULT === "success" ? "success" : "failure";
const summary = {
  schemaVersion: 1,
  runId: process.env.QA_RUN_ID || null,
  runNumber: Number(process.env.QA_RUN_NUMBER) || null,
  status: outcome,
  completedAt: new Date().toISOString(),
  commit: safeString(process.env.QA_COMMIT, 7) || null,
  actionsUrl: /^https:\/\/github\.com\/jdelarosavaldez\/qa-practice-testyard\/actions\/runs\/\d+$/.test(process.env.QA_ACTIONS_URL || "")
    ? process.env.QA_ACTIONS_URL
    : null,
  passed: safeCount(stats?.expected),
  failed: safeCount(stats?.unexpected),
  skipped: safeCount(stats?.skipped),
  flaky: safeCount(stats?.flaky),
  total: [stats?.expected, stats?.unexpected, stats?.skipped, stats?.flaky].every((value) => Number.isInteger(value) && value >= 0)
    ? stats.expected + stats.unexpected + stats.skipped + stats.flaky
    : null,
  durationMs: Number.isFinite(stats?.duration) && stats.duration >= 0 ? Math.round(stats.duration) : null,
  cases,
  casesTruncated: allCases.length > cases.length,
};

await mkdir("qa-summary", { recursive: true });
await writeFile(outputPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
