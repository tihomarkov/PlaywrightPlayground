import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export function readRequests(path: string): unknown[] {
  let content: string;

  try {
    content = readFileSync(path, 'utf-8');
  } catch {
    throw new Error(`Could not read file: ${path}`);
  }

  let data: unknown;

  try {
    data = JSON.parse(content);
  } catch {
    throw new Error(`File contains invalid JSON: ${path}`);
  }

  if (!Array.isArray(data)) {
    throw new Error(`Expected a JSON array in file: ${path}`);
  }

  return data;
}

export function writeSummary(path: string, summary: object): void {
  const folder = dirname(path);
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, JSON.stringify(summary, null, 2), 'utf-8');
}