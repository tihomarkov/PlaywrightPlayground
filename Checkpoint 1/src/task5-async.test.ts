import { describe, test, expect } from 'vitest';
import { loadTitle, tryLoad, loadMany } from './task5-async';

describe('loadTitle', () => {
  test('returns the title of an existing request', async () => {
    expect(await loadTitle(1)).toBe('Broken street light');
  });

  test('rejects for a request that does not exist', async () => {
    await expect(loadTitle(999)).rejects.toThrow('Request 999 not found');
  });
});

describe('tryLoad', () => {
  test('returns the request when it exists', async () => {
    const request = await tryLoad(2);
    expect(request?.title).toBe('Pothole on Main St');
  });

  test('returns null when the request does not exist', async () => {
    expect(await tryLoad(999)).toBeNull();
  });
});

describe('loadMany', () => {
  test('loads requests in the given order and skips missing ones', async () => {
    const requests = await loadMany([3, 999, 1]);
    expect(requests.map((r) => r.id)).toEqual([3, 1]);
  });

  test('returns an empty array for no ids', async () => {
    expect(await loadMany([])).toEqual([]);
  });
});
