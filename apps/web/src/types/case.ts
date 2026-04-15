export interface CaseRow {
  id: string;
  title: string;
  marketplace: string;
  status: string;
  priority: string;
  analyst: string;
  updatedAt: string;
  description?: string;
  createdAt?: string;
  submittedAt?: string;
  evidenceCount?: number;
}
