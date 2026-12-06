import { describe, test, expect } from 'vitest';
import { isOverdue, assign } from './task2-objects';
import type { ServiceRequest } from './types';

function aRequest(changes: Partial<ServiceRequest> = {}): ServiceRequest {
  return { id: 1, title: 'Broken street light', priority: 1, status: 'Submitted', hoursOpen: 0, ...changes };
}

describe('isOverdue', () => {
  test('returns true for a P1 request open for 5 hours', () => {
    expect(isOverdue(aRequest({ priority: 1, hoursOpen: 5 }))).toBe(true);
  });

  test('returns false when hoursOpen equals the SLA exactly', () => {
    expect(isOverdue(aRequest({ priority: 1, hoursOpen: 4 }))).toBe(false);
  });

  test('returns false for a P3 request open for 10 hours', () => {
    expect(isOverdue(aRequest({ priority: 3, hoursOpen: 10 }))).toBe(false);
  });

  test('returns false for resolved requests, however old', () => {
    expect(isOverdue(aRequest({ status: 'Resolved', hoursOpen: 500 }))).toBe(false);
  });
});

describe('assign', () => {
  test('returns the request with the assignee and status InProgress', () => {
    const request = aRequest();
    expect(assign(request, 'clerk1')).toEqual({ ...request, assignee: 'clerk1', status: 'InProgress' });
  });

  test('does not change the original request', () => {
    const request = aRequest();
    assign(request, 'clerk1');
    expect(request.status).toBe('Submitted');
    expect(request).not.toHaveProperty('assignee');
  });
});
