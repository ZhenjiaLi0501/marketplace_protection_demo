import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#dfe7ff_0%,transparent_30%),radial-gradient(circle_at_bottom_right,#e8edff_0%,transparent_25%),linear-gradient(135deg,#eef2ff_0%,#f7f9ff_45%,#eef3ff_100%)] px-4">
      <Suspense fallback={<div>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
