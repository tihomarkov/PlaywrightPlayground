import { describe, test, expect, beforeEach } from 'vitest';
import { RequestQueue } from './task4-classes';
import type { ServiceRequest } from './types';

function aRequest(id: number, priority: number): ServiceRequest {
  return { id, title: `Request ${id}`, priority, status: 'Submitted', hoursOpen: 0 };
}

describe('RequestQueue', () => {
  let queue: RequestQueue;

  beforeEach(() => {
    queue = new RequestQueue();
  });

  test('starts empty', () => {
    expect(queue.size).toBe(0);
  });

  test('size grows when requests are added', () => {
    queue.add(aRequest(1, 3));
    queue.add(aRequest(2, 3));
    expect(queue.size).toBe(2);
  });

  test('next returns the most urgent request first', () => {
    queue.add(aRequest(1, 3));
    queue.add(aRequest(2, 1));
    queue.add(aRequest(3, 5));
    expect(queue.next().id).toBe(2);
  });

  test('next removes the request from the queue', () => {
    queue.add(aRequest(1, 3));
    queue.add(aRequest(2, 1));
    queue.next();
    expect(queue.size).toBe(1);
    expect(queue.next().id).toBe(1);
  });

  test('with equal priority, the request added first comes out first', () => {
    queue.add(aRequest(1, 2));
    queue.add(aRequest(2, 2));
    expect(queue.next().id).toBe(1);
  });

  test('next throws when the queue is empty', () => {
    expect(() => queue.next()).toThrow('Queue is empty');
  });
});
