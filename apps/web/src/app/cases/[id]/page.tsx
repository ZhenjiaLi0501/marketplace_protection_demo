import Link from "next/link";
import AppShell from "@/components/dashboard/AppShell";
import { recentCases } from "@/lib/mock-data";
import CaseStatusPanel from "@/components/dashboard/CaseStatusPanel";
import CaseActivityTimeline from "@/components/dashboard/CaseActivityTimeline";
import {
  fetchCaseByIdServer,
  fetchCaseActivitiesServer,
} from "@/lib/server-api";
import AssignCasePanel from "@/components/dashboard/AssignCasePanel";
import DeleteCaseButton from "@/components/dashboard/DeleteCaseButton";
import SubmitMarketplaceButton from "@/components/dashboard/SubmitMarketplaceButton";
import ProtectedPage from "@/components/auth/ProtectedPage";

function statusClass(status: string) {
  switch (status) {
    case "Open":
      return "bg-[#eaf7ef] text-[#5ca77b]";
    case "Under Review":
      return "bg-[#eef0ff] text-[#6f7ff2]";
    case "Submitted":
      return "bg-[#eef0ff] text-[#6f7ff2]";
    case "Resolved":
      return "bg-[#edf4ff] text-[#6d8ef2]";
    case "Rejected":
      return "bg-[#fff1df] text-[#f0a437]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

function priorityClass(priority: string) {
  switch (priority) {
    case "High":
      return "bg-[#ffe8e8] text-[#ff6b6b]";
    case "Medium":
      return "bg-[#e9f7ef] text-[#61b082]";
    case "Low":
      return "bg-[#edf2ff] text-[#7b90e8]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let currentCase = null;
  let activities = null;
  try {
    const response = await fetchCaseByIdServer(id);
    currentCase = response.data;
    const activitiesResponse = await fetchCaseActivitiesServer(id);
    activities = activitiesResponse.data;
  } catch (error) {
    console.error("Error fetching case details:", error);
  }

  if (!currentCase) {
    return (
      <ProtectedPage allowedRoles={["admin", "manager", "analyst"]}>
        <AppShell>
          <div className="space-y-6">
            <Link
              href="/cases"
              className="inline-block text-sm font-medium text-[#5b7cff] hover:underline"
            >
              ← Back to Cases
            </Link>

            <div className="soft-card p-8">
              <h1 className="text-3xl font-bold text-[#24314f]">
                Case Not Found
              </h1>
              <p className="mt-3 text-[#7c89a8]">
                The requested case does not exist in the current mock dataset.
              </p>
            </div>
          </div>
        </AppShell>
      </ProtectedPage>
    );
  }

  return (
    <ProtectedPage allowedRoles={["admin", "manager", "analyst"]}>
      <AppShell>
        <div className="space-y-6">
          <section className="flex flex-col gap-4">
            <Link
              href="/cases"
              className="inline-block text-sm font-medium text-[#5b7cff] hover:underline"
            >
              ← Back to Cases
            </Link>

            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <div className="text-sm font-medium text-[#7c89a8]">
                  Case #{currentCase.id}
                </div>
                <h1 className="mt-2 text-[34px] font-bold tracking-tight text-[#24314f]">
                  {currentCase.title}
                </h1>

                <div className="mt-4 flex flex-wrap gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(
                      currentCase.status,
                    )}`}
                  >
                    {currentCase.status}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityClass(
                      currentCase.priority,
                    )}`}
                  >
                    {currentCase.priority}
                  </span>

                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-[#5f6f96]">
                    {currentCase.marketplace}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/cases/${currentCase.id}/edit`}
                  className="flex items-center justify-center rounded-2xl border border-white/50 bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md"
                >
                  Edit Case
                </Link>
                <button className="flex items-center justify-center rounded-2xl border border-white/50 bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md">
                  Submit Action
                </button>
                <DeleteCaseButton caseId={currentCase.id} />
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
              <div className="soft-card p-6">
                <h2 className="text-[28px] font-bold text-[#2a3655]">
                  Description
                </h2>
                <p className="mt-4 text-[15px] leading-7 text-[#5f6f96]">
                  {currentCase.description}
                </p>
              </div>

              <div className="soft-card p-6">
                <h2 className="text-[28px] font-bold text-[#2a3655]">
                  Evidence
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-[20px] bg-white/70 p-5">
                    <div className="text-sm text-[#7c89a8]">
                      Primary Screenshot
                    </div>
                    <div className="mt-3 flex h-32 items-center justify-center rounded-2xl border border-dashed border-[#dbe4ff] bg-[#f8fbff] text-sm text-[#9aa8c7]">
                      screenshot_01.png
                    </div>
                  </div>

                  <div className="rounded-[20px] bg-white/70 p-5">
                    <div className="text-sm text-[#7c89a8]">
                      Seller Metadata
                    </div>
                    <div className="mt-3 flex h-32 items-center justify-center rounded-2xl border border-dashed border-[#dbe4ff] bg-[#f8fbff] text-sm text-[#9aa8c7]">
                      seller_report.pdf
                    </div>
                  </div>
                </div>
              </div>

              <div className="soft-card p-6">
                <CaseActivityTimeline items={activities} />

                <div className="mt-6 space-y-5">
                  <div className="flex gap-4">
                    <div className="mt-1 h-3.5 w-3.5 rounded-full bg-[#5b7cff]" />
                    <div>
                      <div className="font-semibold text-[#2d3b58]">
                        Case created
                      </div>
                      <div className="mt-1 text-sm text-[#8b98b6]">
                        {currentCase.createdAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1 h-3.5 w-3.5 rounded-full bg-[#67cf8a]" />
                    <div>
                      <div className="font-semibold text-[#2d3b58]">
                        Analyst assigned
                      </div>
                      <div className="mt-1 text-sm text-[#8b98b6]">
                        Assigned to {currentCase.analyst}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1 h-3.5 w-3.5 rounded-full bg-[#ffb84d]" />
                    <div>
                      <div className="font-semibold text-[#2d3b58]">
                        Marketplace submission logged
                      </div>
                      <div className="mt-1 text-sm text-[#8b98b6]">
                        {currentCase.submittedAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1 h-3.5 w-3.5 rounded-full bg-[#ff7d8a]" />
                    <div>
                      <div className="font-semibold text-[#2d3b58]">
                        Latest status update
                      </div>
                      <div className="mt-1 text-sm text-[#8b98b6]">
                        Current status: {currentCase.status}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <AssignCasePanel
              caseId={String(currentCase.id)}
              currentAnalystUserId={currentCase.analystUserId}
              currentAnalystName={currentCase.analyst}
            />
            <div className="space-y-6">
              <div className="soft-card p-6">
                <h2 className="text-[28px] font-bold text-[#2a3655]">
                  Case Summary
                </h2>

                <div className="mt-5 space-y-4">
                  <div className="rounded-[18px] bg-white/70 p-4">
                    <div className="text-sm text-[#8b98b6]">Marketplace</div>
                    <div className="mt-2 text-lg font-semibold text-[#2d3b58]">
                      {currentCase.marketplace}
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-white/70 p-4">
                    <div className="text-sm text-[#8b98b6]">
                      Assigned Analyst
                    </div>
                    <div className="mt-2 text-lg font-semibold text-[#2d3b58]">
                      {currentCase.analyst}
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-white/70 p-4">
                    <div className="text-sm text-[#8b98b6]">Evidence Files</div>
                    <div className="mt-2 text-lg font-semibold text-[#2d3b58]">
                      {currentCase.evidenceCount}
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-white/70 p-4">
                    <div className="text-sm text-[#8b98b6]">Last Updated</div>
                    <div className="mt-2 text-lg font-semibold text-[#2d3b58]">
                      {currentCase.updatedAt}
                    </div>
                  </div>
                  <AssignCasePanel
                    caseId={String(currentCase.id)}
                    currentAnalystUserId={currentCase.analystUserId}
                    currentAnalystName={currentCase.analyst}
                  />
                  <CaseStatusPanel
                    caseId={String(currentCase.id)}
                    currentStatus={currentCase.status}
                  />
                </div>
              </div>

              <div className="soft-card p-6">
                <h2 className="text-[28px] font-bold text-[#2a3655]">
                  Recommended Actions
                </h2>
                <SubmitMarketplaceButton
                  caseId={String(currentCase.id)}
                  marketplace={currentCase.marketplace}
                />

                <div className="mt-5 space-y-3">
                  <button className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-left text-sm font-semibold text-[#5f6f96] shadow-sm">
                    Request additional evidence
                  </button>
                  <button className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-left text-sm font-semibold text-[#5f6f96] shadow-sm">
                    Escalate to compliance team
                  </button>
                  <button className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-left text-sm font-semibold text-[#5f6f96] shadow-sm">
                    Mark case for marketplace follow-up
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
