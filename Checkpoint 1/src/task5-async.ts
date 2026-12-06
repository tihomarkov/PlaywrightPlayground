// TASK 5 · async / await (session 14)                        20 points
// Run only these tests:  npx vitest run task5

import type { ServiceRequest } from './types';
import { fetchRequest } from './fake-api';

/**
 * Loads one request and returns its title.
 *   await loadTitle(1) -> 'Broken street light'
 *
 * Hint: const request = await fetchRequest(id);
 *       Do not forget the await!
 */
export async function loadTitle(id: number): Promise<string> {
  const request = await fetchRequest(id);
  return  request.title;
}

/**
 * Loads one request. If it does not exist, return null instead of throwing.
 *   await tryLoad(1)   -> the request
 *   await tryLoad(999) -> null
 *
 * Hint: try { return await fetchRequest(id); } catch { return null; }
 */
export async function tryLoad(id: number): Promise<ServiceRequest | null> {
 try { 
  return await fetchRequest(id); 
} catch { 
  return null; 
}
}

/**
 * Loads several requests one by one, in the given order, and returns them.
 * Ids that do not exist are skipped.
 *   await loadMany([3, 999, 1]) -> [request 3, request 1]
 *
 * Hint: use  for (const id of ids) { ... }  with await inside
 *       (NOT forEach: forEach does not wait). You can reuse tryLoad.
 */
export async function loadMany(ids: number[]): Promise<ServiceRequest[]> {
 const results: ServiceRequest[] = [];

  for (const id of ids) {
    const request = await tryLoad(id);
    if (request !== null) {
      results.push(request);
    }
  }

  return results;
}
