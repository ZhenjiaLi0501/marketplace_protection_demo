"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateCase } from "@/lib/api";

type EditCaseFormProps = {
  caseId: string;
  initialData: {
    title: string;
    marketplace: string;
    status: string;
    priority: string;
    analyst: string;
    description: string;
  };
};

export default function EditCaseForm({
  caseId,
  initialData,
}: EditCaseFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !formData.title ||
      !formData.marketplace ||
      !formData.status ||
      !formData.priority ||
      !formData.analyst
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      await updateCase(caseId, formData);
      router.push(`/cases/${caseId}`);
      router.refresh();
    } catch (err) {
      setError("Failed to update case. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="soft-card p-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Case Title *
          </label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Marketplace *
          </label>
          <select
            name="marketplace"
            value={formData.marketplace}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          >
            <option value="Amazon">Amazon</option>
            <option value="eBay">eBay</option>
            <option value="Shopify">Shopify</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Status *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          >
            <option value="Open">Open</option>
            <option value="Under Review">Under Review</option>
            <option value="Submitted">Submitted</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Priority *
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Analyst *
          </label>
          <input
            name="analyst"
            value={formData.analyst}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={6}
            className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
          />
        </div>
      </div>

      {error ? (
        <div className="mt-5 rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
          {error}
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>

        <button
          type="button"
          onClick={() => router.push(`/cases/${caseId}`)}
          className="rounded-2xl border border-white/50 bg-white/70 px-5 py-3 text-sm font-semibold text-[#5f6f96] shadow-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
