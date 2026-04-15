"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { deleteCase } from "@/lib/api";
import { getAuthUser, isRoleAllowed } from "@/lib/auth-client";

type CaseRowActionsProps = {
  caseId: string;
};

export default function CaseRowActions({ caseId }: CaseRowActionsProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const user = getAuthUser();
  const canEdit = isRoleAllowed(user?.role, ["admin", "manager", "analyst"]);
  const canDelete = isRoleAllowed(user?.role, ["admin", "manager"]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this case?",
    );
    if (!confirmed) return;
    try {
      setIsDeleting(true);
      await deleteCase(caseId);
      router.refresh();
      setOpen(false);
    } catch (error) {
      alert("Failed to delete case.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#8b98b6] transition hover:bg-white shadow-sm"
      >
        •••
      </button>

      {open ? (
        <div className="absolute right-0 z-20 mt-2 w-40 rounded-2xl border border-white/60 bg-white/95 p-2 shadow-lg backdrop-blur">
          <Link
            href={`/cases/${caseId}`}
            onClick={() => setOpen(false)}
            className="block rounded-xl px-3 py-2 text-sm font-medium text-[#4d5d7c] transition hover:bg-[#f3f6ff]"
          >
            View
          </Link>
          {canEdit ? (
            <Link
              href={`/cases/${caseId}/edit`}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm font-medium text-[#4d5d7c] transition hover:bg-[#f3f6ff]"
            >
              Edit
            </Link>
          ) : null}
          {canDelete ? (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#d94b4b] transition hover:bg-[#fff1f1] disabled:opacity-60"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
