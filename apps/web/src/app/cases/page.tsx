import Link from "next/link";
import AppShell from "@/components/dashboard/AppShell";
import CasesTable from "@/components/dashboard/CasesTable";
import CasesFilters from "@/components/dashboard/CasesFilters";
import ProtectedPage from "@/components/auth/ProtectedPage";
import { fetchCasesServer } from "@/lib/server-api";

type CasesPageProps = {
  searchParams: Promise<{
    search?: string;
    marketplace?: string;
    status?: string;
    priority?: string;
  }>;
};

export default async function CasesPage({ searchParams }: CasesPageProps) {
  const params = await searchParams;

  const response = await fetchCasesServer({
    search: params.search,
    marketplace: params.marketplace,
    status: params.status,
    priority: params.priority,
  });

  const cases = response.data;

  return (
    <ProtectedPage allowedRoles={["admin", "manager", "analyst"]}>
      <AppShell>
        <div className="space-y-6">
          <section className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h1 className="text-[34px] font-bold tracking-tight text-[#24314f]">
                Cases
              </h1>
              <p className="mt-2 text-[15px] text-[#7c89a8]">
                Manage infringement cases, review status, and assign analysts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button className="rounded-2xl border border-white/50 bg-white/70 px-5 py-3 text-sm font-semibold text-[#5f6f96] shadow-sm">
                Export
              </button>
              <Link
                href="/cases/new"
                className="rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md"
              >
                + Create Case
              </Link>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <div className="soft-card p-5">
              <div className="text-sm text-[#7c89a8]">Total Cases</div>
              <div className="mt-3 text-[36px] font-bold text-[#24314f]">
                {cases.length}
              </div>
            </div>

            <div className="soft-card p-5">
              <div className="text-sm text-[#7c89a8]">Open</div>
              <div className="mt-3 text-[36px] font-bold text-[#24314f]">
                {cases.filter((item: any) => item.status === "Open").length}
              </div>
            </div>

            <div className="soft-card p-5">
              <div className="text-sm text-[#7c89a8]">Under Review</div>
              <div className="mt-3 text-[36px] font-bold text-[#24314f]">
                {
                  cases.filter((item: any) => item.status === "Under Review")
                    .length
                }
              </div>
            </div>

            <div className="soft-card p-5">
              <div className="text-sm text-[#7c89a8]">Resolved</div>
              <div className="mt-3 text-[36px] font-bold text-[#24314f]">
                {cases.filter((item: any) => item.status === "Resolved").length}
              </div>
            </div>
          </section>

          <section className="soft-card p-6">
            <div className="flex flex-col gap-4">
              <CasesFilters
                initialValues={{
                  search: params.search,
                  marketplace: params.marketplace,
                  status: params.status,
                  priority: params.priority,
                }}
              />
              <CasesTable rows={cases} />
            </div>
          </section>
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
