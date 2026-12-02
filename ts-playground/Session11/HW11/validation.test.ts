import { beforeEach, describe, expect, test } from 'vitest';
import { toRequest, validateAll, ValidationError } from '../../Session10/request-report/src/validation';

describe('toRequest', () => {
  let validInput: Record<string, unknown>;

  beforeEach(() => {
    validInput = {
      id: 101,
      title: 'Broken street light on Vitosha Blvd',
      category: 'Lighting',
      priority: 2,
      status: 'Submitted',
      hoursOpen: 12,
    };
  });

  test('returns a ServiceRequest object when all fields are valid', () => {
    // Arrange
    const input = validInput;

    // Act
    const result = toRequest(input);

    // Assert
    expect(result).toEqual({
      id: 101,
      title: 'Broken street light on Vitosha Blvd',
      category: 'Lighting',
      priority: 2,
      status: 'Submitted',
      hoursOpen: 12,
    });
  });

  test('trims leading and trailing spaces from title and category', () => {
    // Arrange
    validInput.title = '   Pothole near school   ';
    validInput.category = '  Roads  ';

    // Act
    const result = toRequest(validInput);

    // Assert
    expect(result.title).toBe('Pothole near school');
    expect(result.category).toBe('Roads');
  });

  test('accepts hoursOpen equal to 0 as a valid boundary value', () => {
    // Arrange
    validInput.hoursOpen = 0;

    // Act
    const result = toRequest(validInput);

    // Assert
    expect(result.hoursOpen).toBe(0);
  });

  test('throws ValidationError when input is null', () => {
    // Arrange
    const input = null;

    // Act & Assert
    expect(() => toRequest(input)).toThrow(ValidationError);
    expect(() => toRequest(input)).toThrow('Request must be an object');
  });

  test('throws ValidationError when id is not an integer', () => {
    // Arrange
    validInput.id = 10.5;

    // Act & Assert
    expect(() => toRequest(validInput)).toThrow(ValidationError);
    expect(() => toRequest(validInput)).toThrow('id must be an integer');
  });

  test('throws ValidationError when title is shorter than 5 characters', () => {
    // Arrange
    validInput.title = 'Bin';

    // Act & Assert
    expect(() => toRequest(validInput)).toThrow(ValidationError);
    expect(() => toRequest(validInput)).toThrow('title must be at least 5 characters');
  });

  test('throws ValidationError when category is empty', () => {
    // Arrange
    validInput.category = '   ';

    // Act & Assert
    expect(() => toRequest(validInput)).toThrow(ValidationError);
    expect(() => toRequest(validInput)).toThrow('category must be a non-empty string');
  });

  test.each([0, 6, 2.5, '2'])('throws ValidationError when priority is invalid (%s)', (badPriority) => {
    // Arrange
    validInput.priority = badPriority;

    // Act & Assert
    expect(() => toRequest(validInput)).toThrow(ValidationError);
    expect(() => toRequest(validInput)).toThrow('priority must be an integer from 1 to 5');
  });

  test('throws ValidationError when status is not one of the allowed values', () => {
    // Arrange
    validInput.status = 'Closed';

    // Act & Assert
    expect(() => toRequest(validInput)).toThrow(ValidationError);
    expect(() => toRequest(validInput)).toThrow('status must be Submitted, In Review, or Resolved');
  });

  test('throws ValidationError when hoursOpen is negative', () => {
    // Arrange
    validInput.hoursOpen = -1;

    // Act & Assert
    expect(() => toRequest(validInput)).toThrow(ValidationError);
    expect(() => toRequest(validInput)).toThrow('hoursOpen must be a number >= 0');
  });
});

describe('validateAll', () => {
  test('separates valid requests and invalid entries with their indexes', () => {
    // Arrange
    const rawItems: unknown[] = [
      { id: 1, title: 'Valid request one', category: 'Roads', priority: 1, status: 'Submitted', hoursOpen: 3 },
      { id: 'bad', title: 'Invalid id item', category: 'Roads', priority: 1, status: 'Submitted', hoursOpen: 3 },
      { id: 2, title: 'Valid request two', category: 'Water', priority: 3, status: 'Resolved', hoursOpen: 10 },
    ];

    // Act
    const result = validateAll(rawItems);

    // Assert
    expect(result.valid).toHaveLength(2);
    expect(result.invalid).toEqual([
      {
        index: 1,
        field: 'id',
        message: 'id must be an integer',
      },
    ]);
  });

  test('returns empty arrays when input array is empty', () => {
    // Arrange
    const rawItems: unknown[] = [];

    // Act
    const result = validateAll(rawItems);

    // Assert
    expect(result).toEqual({ valid: [], invalid: [] });
  });
});