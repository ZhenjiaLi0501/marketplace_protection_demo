import Link from "next/link";
import AppShell from "@/components/dashboard/AppShell";
import EditCaseForm from "@/components/dashboard/EditCaseForm";
import { fetchCaseByIdServer } from "@/lib/server-api";
import ProtectedPage from "@/components/auth/ProtectedPage";

export default async function EditCasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let currentCase = null;

  try {
    const response = await fetchCaseByIdServer(id);
    currentCase = response.data;
  } catch (error) {
    currentCase = null;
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
                The requested case does not exist in the database.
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
              href={`/cases/${id}`}
              className="inline-block text-sm font-medium text-[#5b7cff] hover:underline"
            >
              ← Back to Case Detail
            </Link>

            <div>
              <h1 className="text-[34px] font-bold tracking-tight text-[#24314f]">
                Edit Case #{currentCase.id}
              </h1>
              <p className="mt-2 text-[15px] text-[#7c89a8]">
                Update case information and workflow details.
              </p>
            </div>
          </section>

          <EditCaseForm
            caseId={id}
            initialData={{
              title: currentCase.title ?? "",
              marketplace: currentCase.marketplace ?? "",
              status: currentCase.status ?? "Open",
              priority: currentCase.priority ?? "Medium",
              analyst: currentCase.analyst ?? "",
              description: currentCase.description ?? "",
            }}
          />
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
