import * as fs from 'node:fs';
import * as path from 'node:path';

type Category =
  | 'Roads & Infrastructure'
  | 'Waste Management'
  | 'Water & Utilities'
  | 'Parks & Recreation'
  | 'Public Safety';

type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

type ServiceRequest = {
  id: number;
  title: string;
  category: Category;
  priority: Priority;
  isEmergency: boolean;
};

const ALLOWED_CATEGORIES: string[] = [
  'Roads & Infrastructure',
  'Waste Management',
  'Water & Utilities',
  'Parks & Recreation',
  'Public Safety',
];

const ALLOWED_PRIORITIES: string[] = ['Low', 'Medium', 'High', 'Urgent'];

class FileParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FileParseError';
  }
}

class RequestValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RequestValidationError';
  }
}

function isCategory(value: unknown): value is Category {
  return typeof value === 'string' && ALLOWED_CATEGORIES.includes(value);
}

function isPriority(value: unknown): value is Priority {
  return typeof value === 'string' && ALLOWED_PRIORITIES.includes(value);
}

function validateRequest(item: unknown): ServiceRequest {
  if (typeof item !== 'object' || item === null) {
    throw new RequestValidationError('Request must be a non-null object');
  }

  if (!('id' in item) || typeof item.id !== 'number' || Number.isNaN(item.id) || item.id <= 0) {
    throw new RequestValidationError('Field "id" must be a positive number');
  }

  if (!('title' in item) || typeof item.title !== 'string' || item.title.trim().length < 3) {
    throw new RequestValidationError('Field "title" must be a string with at least 3 characters');
  }

  if (!('category' in item) || !isCategory(item.category)) {
    throw new RequestValidationError(`Field "category" must be one of: ${ALLOWED_CATEGORIES.join(', ')}`);
  }

  if (!('priority' in item) || !isPriority(item.priority)) {
    throw new RequestValidationError(`Field "priority" must be one of: ${ALLOWED_PRIORITIES.join(', ')}`);
  }

  if (!('isEmergency' in item) || typeof item.isEmergency !== 'boolean') {
    throw new RequestValidationError('Field "isEmergency" must be a boolean');
  }

  return {
    id: item.id,
    title: item.title.trim(),
    category: item.category,
    priority: item.priority,
    isEmergency: item.isEmergency,
  };
}

function parseRequestsFile(filePath: string): void {
  let rawContent: string;

  try {
    rawContent = fs.readFileSync(filePath, 'utf-8');
  } catch (error: unknown) {
    const details = error instanceof Error ? error.message : String(error);
    throw new FileParseError(`Failed to read file "${filePath}": ${details}`);
  }

  let parsedData: unknown;

  try {
    parsedData = JSON.parse(rawContent);
  } catch (error: unknown) {
    const details = error instanceof Error ? error.message : String(error);
    throw new FileParseError(`Invalid JSON format: ${details}`);
  }

  if (!Array.isArray(parsedData)) {
    throw new FileParseError('JSON root must be an array of requests');
  }

  const validRequests: ServiceRequest[] = [];

  for (let i = 0; i < parsedData.length; i++) {
    const rawItem: unknown = parsedData[i];

    try {
      const validRequest = validateRequest(rawItem);
      validRequests.push(validRequest);
    } catch (error: unknown) {
      if (!(error instanceof RequestValidationError)) {
        throw error;
      }

      const itemId =
        typeof rawItem === 'object' && rawItem !== null && 'id' in rawItem
          ? String(rawItem.id)
          : 'unknown';

      console.log(`Invalid request at index ${i} (id: ${itemId}): ${error.message}`);
    }
  }

  console.log(`\nSummary: ${validRequests.length} valid, ${parsedData.length - validRequests.length} invalid.`);
}

const requestsFilePath = path.join(__dirname, 'requests.json');
parseRequestsFile(requestsFilePath);

