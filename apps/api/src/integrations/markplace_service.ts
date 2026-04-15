import { submitToAmazon } from "./adapters/amazon_adapter";
import { submitToEbay } from "./adapters/ebay_adapter";
import { submitToShopify } from "./adapters/shopify_adapter";
import {
  MarketplaceSubmissionInput,
  MarketplaceSubmissionResult,
} from "./type";

export async function submitCaseToMarketplace(
  input: MarketplaceSubmissionInput,
): Promise<MarketplaceSubmissionResult> {
  switch (input.marketplace.toLowerCase()) {
    case "amazon":
      return await submitToAmazon(input);
    case "ebay":
      return await submitToEbay(input);
    case "shopify":
      return await submitToShopify(input);
    default:
      throw new Error(`Unsupported marketplace: ${input.marketplace}`);
  }
}
