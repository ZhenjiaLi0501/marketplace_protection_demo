export type InviteCreatedJob = {
  inviteId: number;
  email: string;
  role: string;
  inviteLink: string;
  invitedByName?: string;
};
export type CaseAssignedJob = {
  caseId: number;
  title: string;
  analystName: string;
  assignedByName?: string;
};
export type CaseStatusChangedJob = {
  caseId: number;
  title: string;
  oldStatus: string;
  newStatus: string;
  changedByName?: string;
};
