import {
  MarketplaceSubmissionInput,
  MarketplaceSubmissionResult,
} from "../type";

export async function submitToShopify(
  input: MarketplaceSubmissionInput,
): Promise<MarketplaceSubmissionResult> {
  const mockGraphQLMutation = `
    mutation SubmitEnforcementReport($caseId: ID!, $title: String!){
        submitEnforcementReport(caseId: $caseId, title: $title) {
            reportId
            status
        }
    }
`;
  console.log("Mock shopify GraphQlL mutation:", mockGraphQLMutation.trim());
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    marketplace: "Shopify",
    protocol: "GraphQL",
    submissionStatus: "submitted",
    externalReportId: `SHOPIFY-${input.caseId}-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    message: "Mock Shopify GraphQL enforcement report submitted successfully",
  };
}
