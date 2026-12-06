import { describe, test, expect } from 'vitest';
import { openRequests, titles, countByStatus } from './task3-arrays';
import type { ServiceRequest } from './types';

const requests: ServiceRequest[] = [
  { id: 1, title: 'Street light', priority: 1, status: 'Submitted', hoursOpen: 6 },
  { id: 2, title: 'Pothole', priority: 2, status: 'InProgress', hoursOpen: 10 },
  { id: 3, title: 'Graffiti', priority: 4, status: 'Resolved', hoursOpen: 30 },
  { id: 4, title: 'Fallen tree', priority: 2, status: 'Submitted', hoursOpen: 1 },
];

describe('openRequests', () => {
  test('keeps only requests that are not resolved', () => {
    expect(openRequests(requests).map((r) => r.id)).toEqual([1, 2, 4]);
  });

  test('returns an empty array for an empty list', () => {
    expect(openRequests([])).toEqual([]);
  });
});

describe('titles', () => {
  test('returns all titles in the same order', () => {
    expect(titles(requests)).toEqual(['Street light', 'Pothole', 'Graffiti', 'Fallen tree']);
  });
});

describe('countByStatus', () => {
  test('counts requests in each status', () => {
    expect(countByStatus(requests)).toEqual({ Submitted: 2, InProgress: 1, Resolved: 1 });
  });

  test('returns zeros for an empty list', () => {
    expect(countByStatus([])).toEqual({ Submitted: 0, InProgress: 0, Resolved: 0 });
  });
});
