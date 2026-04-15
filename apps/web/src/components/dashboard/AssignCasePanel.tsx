"use client";

import { useEffect, useState } from "react";
import { assignCase, fetchAnalysts } from "@/lib/api";
import { getAuthUser, isRoleAllowed } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

type AnalystOption = {
  id: number;
  name: string;
  email: string;
  role: "analyst";
};

type AssignCasePanelProps = {
  caseId: string;
  currentAnalystUserId?: number | null;
  currentAnalystName?: string | null;
};

export default function AssignCasePanel({
  caseId,
  currentAnalystUserId,
  currentAnalystName,
}: AssignCasePanelProps) {
  const router = useRouter();
  const user = getAuthUser();
  const canAssign = isRoleAllowed(user?.role, ["admin", "manager"]);

  const [analysts, setAnalysts] = useState<AnalystOption[]>([]);
  const [selectedAnalystId, setSelectedAnalystId] = useState(
    currentAnalystUserId ? String(currentAnalystUserId) : "",
  );
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!canAssign) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadAnalysts() {
      try {
        const response = await fetchAnalysts();
        if (!active) return;
        setAnalysts(response.data);
      } catch {
        if (!active) return;
        setError("Failed to load analysts.");
      } finally {
        if (!active) return;
        setLoading(false);
      }
    }

    loadAnalysts();

    return () => {
      active = false;
    };
  }, [canAssign]);

  async function handleAssign() {
    if (!selectedAnalystId) {
      setError("Please select an analyst.");
      return;
    }

    try {
      setError("");
      setAssigning(true);
      await assignCase(caseId, Number(selectedAnalystId));
      router.refresh();
    } catch {
      setError("Failed to assign case.");
    } finally {
      setAssigning(false);
    }
  }

  if (!canAssign) {
    return (
      <div className="soft-card p-6">
        <h2 className="text-[28px] font-bold text-[#2a3655]">Assignment</h2>
        <div className="mt-5 rounded-[18px] bg-white/70 p-4">
          <div className="text-sm text-[#8b98b6]">Assigned Analyst</div>
          <div className="mt-2 text-lg font-semibold text-[#2d3b58]">
            {currentAnalystName ?? "Unassigned"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="soft-card p-6">
      <h2 className="text-[28px] font-bold text-[#2a3655]">
        Assign / Reassign
      </h2>

      <div className="mt-5 space-y-4">
        <div className="rounded-[18px] bg-white/70 p-4">
          <div className="text-sm text-[#8b98b6]">Current Analyst</div>
          <div className="mt-2 text-lg font-semibold text-[#2d3b58]">
            {currentAnalystName ?? "Unassigned"}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Select Analyst
          </label>

          <select
            value={selectedAnalystId}
            onChange={(e) => setSelectedAnalystId(e.target.value)}
            disabled={loading || assigning}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          >
            <option value="">Choose analyst</option>
            {analysts.map((analyst) => (
              <option key={analyst.id} value={analyst.id}>
                {analyst.name} ({analyst.email})
              </option>
            ))}
          </select>
        </div>

        {error ? (
          <div className="rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
            {error}
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleAssign}
          disabled={loading || assigning}
          className="w-full rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
        >
          {assigning ? "Saving..." : "Save Assignment"}
        </button>
      </div>
    </div>
  );
}
