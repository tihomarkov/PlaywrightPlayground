import { describe, expect, test } from 'vitest';
import { transition } from './lifecycle.js';
import type { RequestAction, RequestState } from './types.js';

describe('request lifecycle transitions', () => {
  describe('valid transitions', () => {
    test('moves from Submitted to InReview with assignee when ASSIGN action is applied', () => {
      // Arrange
      const state: RequestState = { status: 'Submitted' };
      const action: RequestAction = { type: 'ASSIGN', assignee: 'Ivan' };

      // Act
      const nextState = transition(state, action);

      // Assert
      expect(nextState).toEqual({ status: 'InReview', assignee: 'Ivan' });
    });

    test('moves from Submitted to Rejected with reason when REJECT action is applied', () => {
      // Arrange
      const state: RequestState = { status: 'Submitted' };
      const action: RequestAction = { type: 'REJECT', reason: 'Duplicate request' };

      // Act
      const nextState = transition(state, action);

      // Assert
      expect(nextState).toEqual({ status: 'Rejected', reason: 'Duplicate request' });
    });

    test('moves from InReview to WaitingForInfo with question when REQUEST_INFO action is applied', () => {
      // Arrange
      const state: RequestState = { status: 'InReview', assignee: 'Ivan' };
      const action: RequestAction = { type: 'REQUEST_INFO', question: 'What is the exact address?' };

      // Act
      const nextState = transition(state, action);

      // Assert
      expect(nextState).toEqual({ status: 'WaitingForInfo', question: 'What is the exact address?' });
    });

    test('moves from WaitingForInfo back to InReview with assignee when PROVIDE_INFO action is applied', () => {
      // Arrange
      const state: RequestState = { status: 'WaitingForInfo', question: 'What is the exact address?' };
      const action: RequestAction = { type: 'PROVIDE_INFO', assignee: 'Maria' };

      // Act
      const nextState = transition(state, action);

      // Assert
      expect(nextState).toEqual({ status: 'InReview', assignee: 'Maria' });
    });

    test('moves from InReview to Resolved with resolution when RESOLVE action is applied', () => {
      // Arrange
      const state: RequestState = { status: 'InReview', assignee: 'Ivan' };
      const action: RequestAction = { type: 'RESOLVE', resolution: 'Street light replaced' };

      // Act
      const nextState = transition(state, action);

      // Assert
      expect(nextState).toEqual({ status: 'Resolved', resolution: 'Street light replaced' });
    });

    test('moves from InReview to Rejected with reason when REJECT action is applied', () => {
      // Arrange
      const state: RequestState = { status: 'InReview', assignee: 'Ivan' };
      const action: RequestAction = { type: 'REJECT', reason: 'Out of city jurisdiction' };

      // Act
      const nextState = transition(state, action);

      // Assert
      expect(nextState).toEqual({ status: 'Rejected', reason: 'Out of city jurisdiction' });
    });
  });

  describe('invalid transitions', () => {
    test('throws an error when trying to resolve a Submitted request directly', () => {
      // Arrange
      const state: RequestState = { status: 'Submitted' };
      const action: RequestAction = { type: 'RESOLVE', resolution: 'Fixed' };

      // Act & Assert
      expect(() => transition(state, action)).toThrow(
        'Invalid transition: cannot apply "RESOLVE" when status is "Submitted"'
      );
    });

    test('throws an error when trying to request info from a Submitted request', () => {
      // Arrange
      const state: RequestState = { status: 'Submitted' };
      const action: RequestAction = { type: 'REQUEST_INFO', question: 'More details?' };

      // Act & Assert
      expect(() => transition(state, action)).toThrow(
        'Invalid transition: cannot apply "REQUEST_INFO" when status is "Submitted"'
      );
    });

    test('throws an error when trying to resolve a request that is WaitingForInfo', () => {
      // Arrange
      const state: RequestState = { status: 'WaitingForInfo', question: 'Which street?' };
      const action: RequestAction = { type: 'RESOLVE', resolution: 'Done' };

      // Act & Assert
      expect(() => transition(state, action)).toThrow(
        'Invalid transition: cannot apply "RESOLVE" when status is "WaitingForInfo"'
      );
    });

    test('throws an error when trying to assign an already Resolved request', () => {
      // Arrange
      const state: RequestState = { status: 'Resolved', resolution: 'Completed' };
      const action: RequestAction = { type: 'ASSIGN', assignee: 'Ivan' };

      // Act & Assert
      expect(() => transition(state, action)).toThrow(
        'Invalid transition: cannot apply "ASSIGN" when status is "Resolved"'
      );
    });

    test('throws an error when trying to assign an already Rejected request', () => {
      // Arrange
      const state: RequestState = { status: 'Rejected', reason: 'Invalid report' };
      const action: RequestAction = { type: 'ASSIGN', assignee: 'Ivan' };

      // Act & Assert
      expect(() => transition(state, action)).toThrow(
        'Invalid transition: cannot apply "ASSIGN" when status is "Rejected"'
      );
    });
  });
});