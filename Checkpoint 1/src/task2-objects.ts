// TASK 2 · Objects (sessions 8-9)                          15 points
// Run only these tests:  npx vitest run task2

import type { ServiceRequest } from './types';
import { slaHours } from './task1-functions';

/**
 * A request is overdue when:
 *   - it is NOT 'Resolved', and
 *   - hoursOpen is greater than slaHours(priority).
 *   Example: priority 1, hoursOpen 5, status 'Submitted' -> true (5 > 4)
 *            priority 1, hoursOpen 4                       -> false (4 is not > 4)
 *            any request with status 'Resolved'            -> false
 */
export function isOverdue(request: ServiceRequest): boolean {
  return (request.status !== 'Resolved') && request.hoursOpen > slaHours(request.priority); 
}

/**
 * Returns a NEW request with the given assignee and status 'InProgress'.
 * The original request must NOT be changed.
 *
 * Hint: the spread operator copies an object:
 *   return { ...request, assignee: assignee, status: 'InProgress' };
 */
export function assign(request: ServiceRequest, assignee: string): ServiceRequest {
  return { ...request, assignee: assignee, status: 'InProgress' };
}
