import { describe, expect, test } from 'vitest';
import {
  buildRequestSummary,
  calculateSlaHours,
  formatRequestId,
  isAllowedCategory,
  isOverdue,
  isValidTitle,
} from '../../Session7/HW7/request-utils';

describe('formatRequestId', () => {
  test('formats numeric id with default REQ prefix when prefix is omitted', () => {
    // Arrange
    const id = 10;

    // Act
    const result = formatRequestId(id);

    // Assert
    expect(result).toBe('REQ-10');
  });

  test('formats numeric id with a custom prefix when provided', () => {
    // Arrange
    const id = 42;
    const prefix = 'CITY';

    // Act
    const result = formatRequestId(id, prefix);

    // Assert
    expect(result).toBe('CITY-42');
  });
});

describe('calculateSlaHours', () => {
  test.each([
    { priority: '1', expected: 'SLA up to 4h!' },
    { priority: '2', expected: 'SLA up to 24!' },
    { priority: '3', expected: 'SLA up to 72h!' },
    { priority: '4', expected: 'SLA up to 168h!' },
    { priority: '0', expected: 'SLA up to 168h!' },
  ])('returns "$expected" when priority is "$priority"', ({ priority, expected }) => {
    // Arrange
    const inputPriority = priority;

    // Act
    const result = calculateSlaHours(inputPriority);

    // Assert
    expect(result).toBe(expected);
  });
});

describe('isOverdue', () => {
  test('returns true when elapsed hours exceed SLA hours', () => {
    // Arrange
    const elapsedHours = 5;
    const slaHours = 4;

    // Act
    const result = isOverdue(elapsedHours, slaHours);

    // Assert
    expect(result).toBe(true);
  });

  test('returns false when elapsed hours are equal to SLA hours', () => {
    // Arrange
    const elapsedHours = 4;
    const slaHours = 4;

    // Act
    const result = isOverdue(elapsedHours, slaHours);

    // Assert
    expect(result).toBe(false);
  });

  test('returns false when elapsed hours are below SLA hours', () => {
    // Arrange
    const elapsedHours = 2;
    const slaHours = 24;

    // Act
    const result = isOverdue(elapsedHours, slaHours);

    // Assert
    expect(result).toBe(false);
  });
});

describe('isValidTitle', () => {
  test.each([
    { title: '12345', expected: true },
    { title: 'Broken street light', expected: true },
    { title: 'a'.repeat(100), expected: true },
    { title: '1234', expected: false },
    { title: '   abc   ', expected: false },
    { title: 'a'.repeat(101), expected: false },
  ])('returns $expected for title "$title"', ({ title, expected }) => {
    // Arrange
    const inputTitle = title;

    // Act
    const result = isValidTitle(inputTitle);

    // Assert
    expect(result).toBe(expected);
  });
});

describe('isAllowedCategory', () => {
  test('returns true when category exists in the allowed list', () => {
    // Arrange
    const category = 'Roads';
    const allowedCategories = ['Roads', 'Water', 'Parks'];

    // Act
    const result = isAllowedCategory(category, allowedCategories);

    // Assert
    expect(result).toBe(true);
  });

  test('returns false when category is not in the allowed list', () => {
    // Arrange
    const category = 'Noise';
    const allowedCategories = ['Roads', 'Water', 'Parks'];

    // Act
    const result = isAllowedCategory(category, allowedCategories);

    // Assert
    expect(result).toBe(false);
  });
});

describe('buildRequestSummary', () => {
  test('builds formatted summary string from id, title, and status', () => {
    // Arrange
    const formattedId = 'REQ-101';
    const title = 'Broken street light';
    const status = 'Submitted';

    // Act
    const result = buildRequestSummary(formattedId, title, status);

    // Assert
    expect(result).toBe('[REQ-101] Broken street light (Submitted)');
  });
});