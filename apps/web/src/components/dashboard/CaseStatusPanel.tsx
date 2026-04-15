"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateCaseStatus } from "@/lib/api";

type CaseStatusPanelProps = {
  caseId: string;
  currentStatus: string;
};

const statusOptions = [
  "Open",
  "Under Review",
  "Submitted",
  "Resolved",
  "Rejected",
];

export default function CaseStatusPanel({
  caseId,
  currentStatus,
}: CaseStatusPanelProps) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    try {
      setSaving(true);
      setError("");
      await updateCaseStatus(caseId, status);
      router.refresh();
    } catch (err) {
      setError("Failed to update case status. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className="soft-card p-6">
      <h2 className="text-[28px] font-bold text-[#2a3655]">Status Workflow</h2>
      <div className="mt-5 space-y-4">
        <div className="rounded-[18px] bg-white/70 p-4">
          <div className="text-sm text-[#8b98b6]">Current Status</div>
          <div className="mt-2 text-lg font-semibold text-[#2d3b58">
            {currentStatus}
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Update Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          >
            {statusOptions.map((item) => (
              <option key={item} value={item}>
                {item}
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
          onClick={handleSave}
          disabled={saving}
          className="w-full rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
