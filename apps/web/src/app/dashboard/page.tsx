import ProtectedPage from "@/components/auth/ProtectedPage";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { fetchDashboardSummaryServer } from "@/lib/server-api";

export default async function DashboardPage() {
  const response = await fetchDashboardSummaryServer();

  return (
    <ProtectedPage allowedRoles={["admin", "manager", "analyst"]}>
      <DashboardShell summary={response.data} />
    </ProtectedPage>
  );
}
