import {
  MarketplaceSubmissionInput,
  MarketplaceSubmissionResult,
} from "../type";

export async function submitToEbay(
  input: MarketplaceSubmissionInput,
): Promise<MarketplaceSubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    marketplace: "eBay",
    protocol: "REST",
    submissionStatus: "submitted",
    externalReportId: `EBAY-${input.caseId}-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    message: "Mock eBay REST enforcement report submitted successfully",
  };
}
