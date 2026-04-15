import RegisiterInviteForm from "@/components/auth/RegisterInviteForm";

type InvitePageProps = {
  searchParams: Promise<{
    token?: string;
  }>;
};

export default async function RegisterInvitePage({
  searchParams,
}: InvitePageProps) {
  const params = await searchParams;
  const token = params.token || "";

  return <RegisiterInviteForm token={token} />;
}
