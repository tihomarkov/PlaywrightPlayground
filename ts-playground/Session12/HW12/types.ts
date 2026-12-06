export type RequestState =
  | { status: 'Submitted' }
  | { status: 'InReview'; assignee: string }
  | { status: 'WaitingForInfo'; question: string }
  | { status: 'Resolved'; resolution: string }
  | { status: 'Rejected'; reason: string };

export type RequestAction =
  | { type: 'ASSIGN'; assignee: string }
  | { type: 'REQUEST_INFO'; question: string }
  | { type: 'PROVIDE_INFO'; assignee: string }
  | { type: 'RESOLVE'; resolution: string }
  | { type: 'REJECT'; reason: string };