import type { RequestAction, RequestState } from './types.js';

export function transition(state: RequestState, action: RequestAction): RequestState {
  switch (state.status) {
    case 'Submitted':
      if (action.type === 'ASSIGN') {
        return { status: 'InReview', assignee: action.assignee };
      }
      if (action.type === 'REJECT') {
        return { status: 'Rejected', reason: action.reason };
      }
      break;

    case 'InReview':
      if (action.type === 'REQUEST_INFO') {
        return { status: 'WaitingForInfo', question: action.question };
      }
      if (action.type === 'RESOLVE') {
        return { status: 'Resolved', resolution: action.resolution };
      }
      if (action.type === 'REJECT') {
        return { status: 'Rejected', reason: action.reason };
      }
      break;

    case 'WaitingForInfo':
      if (action.type === 'PROVIDE_INFO') {
        return { status: 'InReview', assignee: action.assignee };
      }
      break;

    case 'Resolved':
    case 'Rejected':
      break;
  }

  throw new Error(`Invalid transition: cannot apply "${action.type}" when status is "${state.status}"`);
}