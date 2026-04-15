import Link from "next/link";
import AppShell from "@/components/dashboard/AppShell";
import CreateCaseForm from "@/components/dashboard/CreateCaseForm";
import ProtectedPage from "@/components/auth/ProtectedPage";

export default function NewCasePage() {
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

            <div>
              <h1 className="text-[34px] font-bold tracking-tight text-[#24314f]">
                Create New Case
              </h1>
              <p className="mt-2 text-[15px] text-[#7c89a8]">
                Create a new marketplace enforcement case and assign it to an
                analyst.
              </p>
            </div>
          </section>

          <CreateCaseForm />
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
