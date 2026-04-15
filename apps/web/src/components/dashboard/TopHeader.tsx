"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  clearAuthSession,
  getAuthUser,
  type AuthUser,
} from "@/lib/auth-client";
import { fetchMe, logout } from "@/lib/api";
import { clear } from "console";

function getRoleBadgeClass(role?: string) {
  switch (role) {
    case "admin":
      return "bg-[#ffe8e8] text-[#d94b4b]";
    case "manager":
      return "bg-[#fff4df] text-[#d9902f]";
    case "analyst":
      return "bg-[#edf2ff] text-[#5b7cff]";
    default:
      return "bg-[#eef2f7] text-[#6b7280]";
  }
}

export default function TopHeader() {
  const router = useRouter();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let active = true;

    async function loaddCurrentUser() {
      try {
        const response = await fetchMe();
        if (!active) {
          return;
        }
        setMounted(true);
        setUser(response.data);
      } catch (error) {
        if (!active) {
          return;
        }
        setMounted(true);
        setUser(null);
        clearAuthSession();
      }
    }
    loaddCurrentUser();
    return () => {
      active = false;
    };
  }, [pathname]);

  const initials = useMemo(() => {
    if (!user?.name) return "U";

    return user.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }, [user]);

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
    } finally {
      clearAuthSession();
      setUser(null);
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <header className="border-b border-white/40 bg-white/35 px-6 py-5 backdrop-blur-md md:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="flex h-12 max-w-[520px] items-center rounded-2xl bg-white/70 px-4 shadow-sm">
            <span className="mr-3 text-[#94a3b8]">⌕</span>
            <input
              type="text"
              placeholder="Global search (UI only for now)..."
              className="w-full bg-transparent text-sm text-[#334155] outline-none placeholder:text-[#a0aec0]"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#64748b] shadow-sm">
            🔔
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#64748b] shadow-sm">
            △
          </button>

          {mounted && user ? (
            <div className="flex items-center gap-3 rounded-full bg-white/70 px-3 py-2 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#c7d2fe] to-[#93c5fd] text-sm font-bold text-[#24314f]">
                {initials}
              </div>

              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#334155]">
                  {user.name}
                </div>
                <div className="mt-1">
                  <span
                    className={`rounded-full px-2 py-1 text-[11px] font-semibold ${getRoleBadgeClass(
                      user.role,
                    )}`}
                  >
                    {user.role}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="ml-2 rounded-xl border border-white/50 bg-white/70 px-3 py-2 text-xs font-semibold text-[#5f6f96] shadow-sm transition hover:bg-white"
              >
                Logout
              </button>
            </div>
          ) : mounted ? (
            <Link
              href="/login"
              className="rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-[#5f6f96] shadow-sm transition hover:bg-white"
            >
              Sign In
            </Link>
          ) : (
            <div className="h-11 w-[180px] rounded-full bg-white/50" />
          )}
        </div>
      </div>
    </header>
  );
}
