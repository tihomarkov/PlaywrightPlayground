import { describe, test, expect } from 'vitest';
import { formatRequestId, slaHours } from './task1-functions';

describe('formatRequestId', () => {
  test.each([
    { id: 7, expected: 'REQ-0007' },
    { id: 42, expected: 'REQ-0042' },
    { id: 1234, expected: 'REQ-1234' },
  ])('formats $id as $expected', ({ id, expected }) => {
    expect(formatRequestId(id)).toBe(expected);
  });
});

describe('slaHours', () => {
  test.each([
    { priority: 1, expected: 4 },
    { priority: 2, expected: 24 },
    { priority: 3, expected: 24 },
    { priority: 4, expected: 72 },
    { priority: 5, expected: 72 },
  ])('priority $priority has an SLA of $expected hours', ({ priority, expected }) => {
    expect(slaHours(priority)).toBe(expected);
  });

  test.each([0, 6, -1])('throws for priority %i', (priority) => {
    expect(() => slaHours(priority)).toThrow('Priority must be 1-5');
  });
});
