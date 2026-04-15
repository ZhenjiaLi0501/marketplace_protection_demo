import { getAnalysts } from "./../controller/usercontroller";
export type MarketplaceSubmissionInput = {
  caseId: number;
  title: string;
  marketplace: string;
  description?: string | null;
  analyst?: string | null;
};
export type MarketplaceSubmissionResult = {
  marketplace: string;
  protocol: "REST" | "GraphQL";
  submissionStatus: "submitted" | "failed" | "queued";
  externalReportId: string;
  submittedAt: string;
  message: string;
};
