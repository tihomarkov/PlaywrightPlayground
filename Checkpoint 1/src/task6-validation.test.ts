import { describe, test, expect } from 'vitest';
import { isValidTitle } from './task6-validation';

// TASK 6 · Write at least 4 tests for isValidTitle.
// Requirements:
//   - give every test a name that reads like a sentence
//   - follow Arrange · Act · Assert
//   - test the boundaries: 4 characters (invalid), 5 (valid), 100 (valid), 101 (invalid)
//   - one test for a title with spaces around it, e.g. '  abc  ' (only 3 real characters)
//   - bonus: use test.each for the boundary cases
//
// Hint: 'a'.repeat(100) creates a string of 100 characters.
//
// The example below is done for you. Replace test.todo lines with real tests.

describe('isValidTitle', () => {
  test('returns true for a normal title', () => {
    // Arrange
    const title = 'Broken street light';

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(true);
  });

  test('returns false for a title with 4 characters', () => {
    // Arrange
    const title = 'a'.repeat(4);

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(false);
  });

  test('returns true for a title with 5 characters', () => {
    // Arrange
    const title = 'a'.repeat(5);

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(true);
  });

  test('returns true for a title with 100 characters', () => {
    // Arrange
    const title = 'a'.repeat(100);

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(true);
  });

  test('returns false for a title with 101 characters', () => {
    // Arrange
    const title = 'a'.repeat(101);

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(false);
  });

  test('ignores spaces around the title', () => {
    // Arrange
    const title = '   abc   ';

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(false);
  });
});
