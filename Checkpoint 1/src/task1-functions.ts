// TASK 1 · Functions and strings (sessions 5-7)          10 points
// Run only these tests:  npx vitest run task1

/**
 * Turns a number into a request id with 4 digits.
 *   formatRequestId(42)   -> 'REQ-0042'
 *   formatRequestId(7)    -> 'REQ-0007'
 *   formatRequestId(1234) -> 'REQ-1234'
 *
 * Hint: String(id).padStart(4, '0')
 */
export function formatRequestId(id: number): string {
 return String(`REQ-${String(id).padStart(4, '0')}`); 
}

/**
 * Returns how many hours the city has to resolve a request.
 *   priority 1     -> 4
 *   priority 2 or 3 -> 24
 *   priority 4 or 5 -> 72
 * Any other number (0, 6, -1, ...) must throw an Error
 * with the message 'Priority must be 1-5'.
 *
 * Hint: start with the invalid case:
 *   if (priority < 1 || priority > 5) { throw new Error('Priority must be 1-5'); }
 */
export function slaHours(priority: number): number {
  if (priority < 1 || priority > 5) { 
    throw new Error('Priority must be 1-5');
  } 
  if (priority === 1){
    return 4;
  } else if (priority === 2 || priority === 3){
    return 24;
  } else {
    return 72;
  }
}
