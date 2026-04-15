"use client";

import { useRouter } from "next/navigation";
import { deleteCase } from "@/lib/api";
import { useState } from "react";
import { getAuthUser, isRoleAllowed } from "@/lib/auth-client";

type DeleteCaseButtonProps = {
  caseId: string;
};

export default function DeleteCaseButton({ caseId }: DeleteCaseButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const user = getAuthUser();
  const canDelete = isRoleAllowed(user?.role, ["admin", "manager"]);

  if (!canDelete) return null;

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this case?",
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);
      await deleteCase(caseId);
      router.push("/cases");
      router.refresh();
    } catch (error) {
      alert("Failed to delete case.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="inline-flex items-center justify-center rounded-2xl border border-[#ffd6d6] bg-[#fff1f1] px-5 py-3 text-sm font-semibold text-[#d94b4b] shadow-sm transition hover:bg-[#ffe8e8] disabled:opacity-60"
    >
      {isDeleting ? "Deleting..." : "Delete Case"}
    </button>
  );
}
