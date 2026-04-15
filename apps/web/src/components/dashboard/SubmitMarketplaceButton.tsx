"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitCaseToMarketplace } from "@/lib/api";

type SubmitMarketplaceButtonProps = {
  caseId: string;
  marketplace: string;
};

export default function SubmitMarketplaceButton({
  caseId,
  marketplace,
}: SubmitMarketplaceButtonProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    try {
      setSubmitting(true);
      setError("");
      await submitCaseToMarketplace(caseId);
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to submit case to marketplace";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleSubmit}
        disabled={submitting}
        className="rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
      >
        {submitting ? "Submitting..." : `Submit to ${marketplace}`}
      </button>
      {error ? (
        <div className="rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
          {error}
        </div>
      ) : null}
    </div>
  );
}
