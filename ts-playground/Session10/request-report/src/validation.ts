import type { InvalidEntry, ServiceRequest, Status } from './types.js';
import { STATUSES } from './types.js';

const MIN_TITLE_LENGTH = 5;
const MIN_PRIORITY = 1;
const MAX_PRIORITY = 5;

export class ValidationError extends Error {
  constructor(public readonly field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

function isValidStatus(value: unknown): value is Status {
  for (const status of STATUSES) {
    if (value === status) {
      return true;
    }
  }
  return false;
}

export function toRequest(value: unknown): ServiceRequest {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ValidationError('item', 'Request must be an object');
  }

  if (!('id' in value) || typeof value.id !== 'number' || !Number.isInteger(value.id)) {
    throw new ValidationError('id', 'id must be an integer');
  }

  if (!('title' in value) || typeof value.title !== 'string' || value.title.trim().length < MIN_TITLE_LENGTH) {
    throw new ValidationError('title', `title must be at least ${MIN_TITLE_LENGTH} characters`);
  }

  if (!('category' in value) || typeof value.category !== 'string' || value.category.trim() === '') {
    throw new ValidationError('category', 'category must be a non-empty string');
  }

  if (
    !('priority' in value) ||
    typeof value.priority !== 'number' ||
    !Number.isInteger(value.priority) ||
    value.priority < MIN_PRIORITY ||
    value.priority > MAX_PRIORITY
  ) {
    throw new ValidationError('priority', `priority must be an integer from ${MIN_PRIORITY} to ${MAX_PRIORITY}`);
  }

  if (!('status' in value) || !isValidStatus(value.status)) {
    throw new ValidationError('status', 'status must be Submitted, In Review, or Resolved');
  }

  if (!('hoursOpen' in value) || typeof value.hoursOpen !== 'number' || Number.isNaN(value.hoursOpen) || value.hoursOpen < 0) {
    throw new ValidationError('hoursOpen', 'hoursOpen must be a number >= 0');
  }

  return {
    id: value.id,
    title: value.title.trim(),
    category: value.category.trim(),
    priority: value.priority,
    status: value.status,
    hoursOpen: value.hoursOpen,
  };
}

export function validateAll(raw: readonly unknown[]): { valid: ServiceRequest[]; invalid: InvalidEntry[] } {
  const valid: ServiceRequest[] = [];
  const invalid: InvalidEntry[] = [];

  for (let i = 0; i < raw.length; i++) {
    try {
      const request = toRequest(raw[i]);
      valid.push(request);
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        invalid.push({
          index: i,
          field: error.field,
          message: error.message,
        });
      } else {
        throw error;
      }
    }
  }

  return { valid, invalid };
}