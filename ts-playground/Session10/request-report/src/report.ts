import { overdueHours, slaHours } from './sla.js';
import type { CategorySummary, InvalidEntry, Report, ReportLine, ServiceRequest } from './types.js';
import { STATUSES } from './types.js';

export function buildReport(valid: readonly ServiceRequest[]): Report {
  const report: Report = {
    Submitted: [],
    'In Review': [],
    Resolved: [],
  };

  for (const request of valid) {
    const line: ReportLine = {
      request,
      slaHours: slaHours(request.priority),
      overdueHours: overdueHours(request),
    };
    report[request.status].push(line);
  }

  for (const status of STATUSES) {
    report[status].sort((a, b) => b.overdueHours - a.overdueHours);
  }

  return report;
}

export function buildCategoryReport(valid: readonly ServiceRequest[]): CategorySummary[] {
  const totals: Record<string, { count: number; totalHours: number }> = {};

  for (const request of valid) {
    const current = totals[request.category];
    if (current !== undefined) {
      current.count += 1;
      current.totalHours += request.hoursOpen;
    } else {
      totals[request.category] = {
        count: 1,
        totalHours: request.hoursOpen,
      };
    }
  }

  const result: CategorySummary[] = [];

  for (const category of Object.keys(totals)) {
    const entry = totals[category];
    if (entry !== undefined) {
      const average = Math.round((entry.totalHours / entry.count) * 10) / 10;
      result.push({
        category,
        requestCount: entry.count,
        averageHoursOpen: average,
      });
    }
  }

  return result;
}

export function printReport(report: Report, invalid: readonly InvalidEntry[]): void {
  for (const status of STATUSES) {
    const lines = report[status];
    console.log(`\n=== ${status} (${lines.length}) ===`);

    for (const line of lines) {
      const overdueText = line.overdueHours > 0 ? `OVERDUE by ${line.overdueHours}h` : 'on time';
      console.log(
        `  #${line.request.id} [${line.request.category}] ${line.request.title} (P${line.request.priority}, ${line.request.hoursOpen}h / SLA ${line.slaHours}h -> ${overdueText})`
      );
    }
  }

  console.log(`\n=== Invalid Entries (${invalid.length}) ===`);
  for (const entry of invalid) {
    console.log(`  index ${entry.index} (${entry.field}): ${entry.message}`);
  }
}

export function printCategoryReport(categoryReport: readonly CategorySummary[]): void {
  console.log('\n=== Requests per Category ===');
  for (const item of categoryReport) {
    console.log(`  ${item.category}: ${item.requestCount} requests, average ${item.averageHoursOpen}h open`);
  }
}
