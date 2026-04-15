import AppShell from "@/components/dashboard/AppShell";
import ProtectedPage from "@/components/auth/ProtectedPage";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <ProtectedPage allowedRoles={["admin", "manager"]}>
      <AppShell>
        <div className="space-y-6">
          <section>
            <h1 className="text-[34px] font-bold tracking-tight text-[#24314f]">
              Settings
            </h1>
            <p className="mt-2 text-[15px] text-[#7c89a8]">
              Manage internal platform administration tools.
            </p>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Link
              href="/settings/invites"
              className="soft-card block p-6 transition hover:translate-y-[-2px]"
            >
              <h2 className="text-xl font-bold text-[#2a3655]">
                Invite Management
              </h2>
              <p className="mt-2 text-sm text-[#7c89a8]">
                Create invite links and review invite history.
              </p>
            </Link>

            <Link
              href="/settings/users"
              className="soft-card block p-6 transition hover:translate-y-[-2px]"
            >
              <h2 className="text-xl font-bold text-[#2a3655]">
                User Management
              </h2>
              <p className="mt-2 text-sm text-[#7c89a8]">
                View current platform users and access roles.
              </p>
            </Link>
          </section>
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
