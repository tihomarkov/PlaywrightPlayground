// TASK 4 · Classes (sessions 8, 12)                         20 points
// Run only these tests:  npx vitest run task4

import type { ServiceRequest } from './types';

/**
 * A queue of requests waiting to be handled.
 *
 *   const queue = new RequestQueue();
 *   queue.add(request);   // adds a request
 *   queue.size;           // how many requests are waiting (a getter, no brackets)
 *   queue.next();         // removes and returns the MOST URGENT request
 *                         // (the smallest priority number; 1 before 2).
 *                         // If two have the same priority, the one added first wins.
 *                         // If the queue is empty, throw Error('Queue is empty').
 *
 * Hint: keep the requests in a private array:
 *   private items: ServiceRequest[] = [];
 * For next(): find the index of the most urgent request with a for loop,
 * then remove it with  this.items.splice(index, 1)[0]
 */
export class RequestQueue {
  private items: ServiceRequest[] = [];

  add(request: ServiceRequest): void {
    this.items.push(request);
  }

  get size(): number {
    return this.items.length;
  }

  next(): ServiceRequest {
    if (this.items.length === 0) {
      throw new Error('Queue is empty');
    }

    let bestIndex = 0;

    for (let i = 1; i < this.items.length; i++) {
      if (this.items[i].priority < this.items[bestIndex].priority) {
        bestIndex = i;
      }
    }

    return this.items.splice(bestIndex, 1)[0];
  }
}
