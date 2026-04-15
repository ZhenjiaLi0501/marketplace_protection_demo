import type { KpiItem, JobItem, UpdateItem } from "@/types/dashboard";
import type { CaseRow } from "@/types/case";

export const dashboardKpis: KpiItem[] = [
  { title: "Open Cases", value: "24", change: "8.65%", type: "blue" },
  { title: "Under Review", value: "8", change: "8.35%", type: "orange" },
  { title: "Resolved", value: "154", change: "8.20%", type: "green" },
  { title: "Rejected", value: "5", change: "11.3%", type: "red" },
];

export const jobQueueItems: JobItem[] = [
  { title: "Sync ebay", desc: "cases 5 seconds ago", time: "3 m ago" },
  { title: "Notify analyst", desc: "3rd cases Amazon ago", time: "45 m ago" },
  {
    title: "Generate dashboard",
    desc: "3d amazon case 1 mute ago",
    time: "1 m ago",
  },
  { title: "Submit Amazon case", desc: "boans 5 secnts ago", time: "23 m" },
];

export const recentCases: CaseRow[] = [
  {
    id: "1235",
    title: "Counterfeit Nike Shoes",
    marketplace: "Amazon",
    status: "Open",
    priority: "High",
    analyst: "Emily Smith",
    updatedAt: "5 min ago",
    createdAt: "2026-03-28 10:20 AM",
    submittedAt: "2026-03-28 11:10 AM",
    evidenceCount: 4,
    description:
      "Potential counterfeit Nike footwear listings were detected on Amazon. Multiple seller accounts used similar product images and inconsistent brand markings.",
  },
  {
    id: "1234",
    title: "Fake Apple AirPods Pro",
    marketplace: "eBay",
    status: "Under Review",
    priority: "Medium",
    analyst: "Robert Johnson",
    updatedAt: "20 min ago",
    createdAt: "2026-03-27 02:15 PM",
    submittedAt: "2026-03-27 03:00 PM",
    evidenceCount: 3,
    description:
      "Suspected fake AirPods Pro listings were reported on eBay. Seller content and pricing patterns indicate possible trademark infringement.",
  },
  {
    id: "1233",
    title: "Trademark Misuse Listing",
    marketplace: "Shopify",
    status: "Submitted",
    priority: "Low",
    analyst: "Alice Brown",
    updatedAt: "1 hour ago",
    createdAt: "2026-03-26 09:00 AM",
    submittedAt: "2026-03-26 09:30 AM",
    evidenceCount: 2,
    description:
      "A Shopify storefront appears to misuse protected trademark terms in product titles and collection pages.",
  },
  {
    id: "1231",
    title: "Brand Abuse Complaint",
    marketplace: "eBay",
    status: "Resolved",
    priority: "Medium",
    analyst: "Kevin Lee",
    updatedAt: "3 hours ago",
    createdAt: "2026-03-24 01:40 PM",
    submittedAt: "2026-03-24 02:10 PM",
    evidenceCount: 5,
    description:
      "Several listings were flagged for misleading brand association. Marketplace compliance team reviewed and resolved the issue.",
  },
  {
    id: "1230",
    title: "Unauthorized Seller Listing",
    marketplace: "Amazon",
    status: "Rejected",
    priority: "High",
    analyst: "Anna White",
    updatedAt: "Yesterday",
    createdAt: "2026-03-23 04:20 PM",
    submittedAt: "2026-03-23 05:00 PM",
    evidenceCount: 1,
    description:
      "Unauthorized seller listing was escalated, but the marketplace rejected the complaint due to insufficient supporting evidence.",
  },
  {
    id: "1228",
    title: "Duplicate Seller Account",
    marketplace: "Amazon",
    status: "Open",
    priority: "Medium",
    analyst: "Sophia Chen",
    updatedAt: "Yesterday",
    createdAt: "2026-03-22 12:00 PM",
    submittedAt: "2026-03-22 12:20 PM",
    evidenceCount: 2,
    description:
      "Duplicate seller accounts were discovered using similar catalog structures and overlapping product metadata.",
  },
  {
    id: "1226",
    title: "Suspicious Product Clone",
    marketplace: "Shopify",
    status: "Under Review",
    priority: "High",
    analyst: "David Kim",
    updatedAt: "2 days ago",
    createdAt: "2026-03-21 08:45 AM",
    submittedAt: "2026-03-21 09:05 AM",
    evidenceCount: 6,
    description:
      "Product clone storefront replicated branding assets and copied protected visual content from the original merchant page.",
  },
];
export const enforcementUpdates: UpdateItem[] = [
  {
    title: "Amazon",
    desc: "Counterfeit listing removed",
    time: "19 min ago",
    color: "bg-[#ffb84d]",
  },
  {
    title: "eBay",
    desc: "Trademark infringement updated",
    time: "30 min ago",
    color: "bg-[#5b9cff]",
  },
  {
    title: "Shopify",
    desc: "Product takedown in review",
    time: "1 hour ago",
    color: "bg-[#67cf8a]",
  },
  {
    title: "Anna White",
    desc: "Case priority updated",
    time: "2 hours ago",
    color: "bg-[#2e3a67]",
  },
];
