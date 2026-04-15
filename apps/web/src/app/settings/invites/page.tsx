import AppShell from "@/components/dashboard/AppShell";
import ProtectedPage from "@/components/auth/ProtectedPage";
import InviteManagementPanel from "@/components/settings/InviteManagementPanel";

export default function SettingsInvitesPage() {
  return (
    <ProtectedPage allowedRoles={["admin", "manager"]}>
      <AppShell>
        <div className="space-y-6">
          <section>
            <h1 className="text-[34px] font-bold tracking-tight text-[#24314f]">
              Invite Management
            </h1>
            <p className="mt-2 text-[15px] text-[#7c89a8]">
              Create internal invites and monitor invitation status.
            </p>
          </section>

          <InviteManagementPanel />
        </div>
      </AppShell>
    </ProtectedPage>
  );
}
