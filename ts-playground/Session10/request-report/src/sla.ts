import type { ServiceRequest } from './types.js';

const HIGH_PRIORITY = 1;
const MEDIUM_PRIORITY_MAX = 3;

const HIGH_PRIORITY_SLA = 4;
const MEDIUM_PRIORITY_SLA = 24;
const LOW_PRIORITY_SLA = 72;

export function slaHours(priority: number): number {
  if (priority === HIGH_PRIORITY) {
    return HIGH_PRIORITY_SLA;
  }
  if (priority <= MEDIUM_PRIORITY_MAX) {
    return MEDIUM_PRIORITY_SLA;
  }
  return LOW_PRIORITY_SLA;
}

export function overdueHours(r: ServiceRequest): number {
  if (r.status === 'Resolved') {
    return 0;
  }

  const limit = slaHours(r.priority);
  const overdue = r.hoursOpen - limit;

  if (overdue > 0) {
    return overdue;
  }
  return 0;
}