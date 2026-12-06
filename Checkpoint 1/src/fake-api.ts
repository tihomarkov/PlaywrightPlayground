// This file is complete. You do NOT need to change it.
// It pretends to be the Citizen Portal API: every call takes a few milliseconds
// and returns a Promise, just like a real HTTP call or a Playwright action.

import type { ServiceRequest } from './types';

const DATA: ServiceRequest[] = [
  { id: 1, title: 'Broken street light', priority: 1, status: 'Submitted', hoursOpen: 6 },
  { id: 2, title: 'Pothole on Main St', priority: 2, status: 'InProgress', hoursOpen: 10, assignee: 'clerk1' },
  { id: 3, title: 'Graffiti on wall', priority: 4, status: 'Resolved', hoursOpen: 30 },
];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Returns the request with this id, or throws Error('Request <id> not found'). */
export async function fetchRequest(id: number): Promise<ServiceRequest> {
  await wait(5);
  const found = DATA.find((r) => r.id === id);
  if (!found) {
    throw new Error(`Request ${id} not found`);
  }
  return { ...found };
}
