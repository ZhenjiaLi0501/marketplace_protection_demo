import AppShell from "./AppShell";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";
import WelcomeBanner from "./WelcomeBanner";
import KpiCard from "./KpiCard";
import OverviewCard from "./OverviewCard";
import JobQueueCard from "./JobQueueCard";
import RecentCasesCard from "./RecentCasesCard";
import UpdatesCard from "./UpdatesCard";

import { dashboardKpis } from "@/lib/mock-data";

type DashboardSummary = {
  total: number;
  open: number;
  underReview: number;
  resolved: number;
  rejected: number;
  recentCases: Array<{
    id: number;
    title: string;
    marketplace: string;
    status: string;
    priority: string;
    analyst: string;
    updatedAt: string;
  }>;
};
type DashboardShellProps = {
  summary: DashboardSummary;
};

export default function DashboardShell({ summary }: DashboardShellProps) {
  return (
    <AppShell>
      <div className="space-y-6">
        <WelcomeBanner />

        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Open Cases"
            value={String(summary.open)}
            change="Live"
            type="blue"
          />
          <KpiCard
            title="Under Review"
            value={String(summary.underReview)}
            change="Live"
            type="orange"
          />
          <KpiCard
            title="Resolved"
            value={String(summary.resolved)}
            change="Live"
            type="green"
          />
          <KpiCard
            title="Rejected"
            value={String(summary.rejected)}
            change="Live"
            type="red"
          />
        </section>
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.7fr_1fr]">
          <OverviewCard />
          <JobQueueCard />
        </section>
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.7fr_1fr]">
          <RecentCasesCard rows={summary.recentCases} />
          <UpdatesCard />
        </section>
      </div>
    </AppShell>
  );
}
