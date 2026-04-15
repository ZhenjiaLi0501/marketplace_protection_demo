import {
  MarketplaceSubmissionInput,
  MarketplaceSubmissionResult,
} from "../type";

export async function submitToAmazon(
  input: MarketplaceSubmissionInput,
): Promise<MarketplaceSubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    marketplace: "Amazon",
    protocol: "REST",
    submissionStatus: "submitted",
    externalReportId: `AMZ-${input.caseId}-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    message: "Mock Amazon REST enforcement report submitted successfully",
  };
}
