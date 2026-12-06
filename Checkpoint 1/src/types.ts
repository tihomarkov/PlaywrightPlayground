// This file is complete. You do NOT need to change it.
// It describes a service request in the Citizen Portal.

export type RequestStatus = 'Submitted' | 'InProgress' | 'Resolved';

export interface ServiceRequest {
  id: number;
  title: string;
  priority: number; // 1 (most urgent) to 5 (least urgent)
  status: RequestStatus;
  hoursOpen: number;
  assignee?: string; // optional: nobody is assigned yet
}
