"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  clearAuthSession,
  isRoleAllowed,
  saveAuthUser,
  type AuthUser,
  type AppUserRole,
} from "@/lib/auth-client";
import { fetchMe } from "@/lib/api";
import { clear } from "console";
type ProtectedPageProps = {
  children: ReactNode;
  allowedRoles?: AppUserRole[];
};

export default function ProtectedPage({
  children,
  allowedRoles,
}: ProtectedPageProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;
    async function checkAccess() {
      try {
        const response = await fetchMe();
        const currentUser = response.data as AuthUser;
        if (!active) {
          return;
        }
        saveAuthUser(currentUser);
        setMounted(true);
        if (allowedRoles && !isRoleAllowed(currentUser.role, allowedRoles)) {
          router.replace("/dashboard");
          return;
        }
        setAuthorized(true);
      } catch (error) {
        if (!active) {
          return;
        }
        clearAuthSession();
        setMounted(true);
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      }
    }
    checkAccess();
    return () => {
      active = false;
    };
  }, [allowedRoles, pathname, router]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#dfe7ff_0%,transparent_30%),radial-gradient(circle_at_bottom_right,#e8edff_0%,transparent_25%),linear-gradient(135deg,#eef2ff_0%,#f7f9ff_45%,#eef3ff_100%)]">
        <div className="glass-card px-6 py-4 text-sm font-semibold text-[#5f6f96]">
          Checking access...
        </div>
      </div>
    );
  }

  if (!authorized) {
    return null;
  }

  return <>{children}</>;
}
