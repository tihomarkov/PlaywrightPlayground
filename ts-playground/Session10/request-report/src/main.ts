import { readRequests, writeSummary } from './io.js';
import { buildCategoryReport, buildReport, printCategoryReport, printReport } from './report.js';
import { validateAll } from './validation.js';

// Run with: npx tsx src/main.ts [path]   (default: data/requests.json)
const INPUT_PATH = process.argv[2] ?? 'data/requests.json';

function main(): void {
  const raw = readRequests(INPUT_PATH);
  const { valid, invalid } = validateAll(raw);

  const report = buildReport(valid);
  const categoryReport = buildCategoryReport(valid);

  printReport(report, invalid);
  printCategoryReport(categoryReport);

  writeSummary('out/summary.json', {
    byStatus: report,
    byCategory: categoryReport,
  });

  process.exitCode = invalid.length > 0 ? 1 : 0;
}

main();