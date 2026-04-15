import AppShell from "@/components/dashboard/AppShell";
import ProtectedPage from "@/components/auth/ProtectedPage";
import UserManagementPanel from "@/components/settings/UserManagementPanel";

export default function SettingsUsersPage() {
  return (
    <ProtectedPage allowedRoles={["admin", "manager"]}>
      <AppShell>
        <div className="space-y-6">
          <section>
            <h1 className="text-[34px] font-bold tracking-tight text-[#24314f]">
              User Management
            </h1>
            <p className="mt-2 text-[15px] text-[#7c89a8]">
              View internal users and review current access roles.
            </p>
          </section>

          <UserManagementPanel />
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
