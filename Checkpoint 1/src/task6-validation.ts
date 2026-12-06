// TASK 6 · Write your own tests (session 11)                15 points
// This function is ALREADY CORRECT. Do not change it.
// Your job: open task6-validation.test.ts and write the tests.

/**
 * A title is valid when, after trimming spaces, it has 5 to 100 characters.
 */
export function isValidTitle(title: string): boolean {
  const length = title.trim().length;
  return length >= 5 && length <= 100;
}
