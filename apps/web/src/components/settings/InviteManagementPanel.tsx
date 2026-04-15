"use client";

import { useEffect, useMemo, useState } from "react";
import { createInvite, fetchInvites } from "@/lib/api";
import { getAuthUser } from "@/lib/auth-client";

type InviteRow = {
  id: number;
  email: string;
  role: string;
  expiresAt: string;
  acceptedAt: string | null;
  createdAt: string;
  invitedByUserId: number | null;
  invitedByName: string | null;
  status: "pending" | "accepted" | "expired";
};

function statusClass(status: InviteRow["status"]) {
  switch (status) {
    case "pending":
      return "bg-[#eef2ff] text-[#5b7cff]";
    case "accepted":
      return "bg-[#eaf7ef] text-[#57a773]";
    case "expired":
      return "bg-[#fff1f1] text-[#d94b4b]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

export default function InviteManagementPanel() {
  const user = getAuthUser();
  const isManager = user?.role === "manager";

  const [formData, setFormData] = useState({
    email: "",
    role: isManager ? "analyst" : "analyst",
  });

  const [invites, setInvites] = useState<InviteRow[]>([]);
  const [latestInviteLink, setLatestInviteLink] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadInvites() {
    try {
      setLoading(true);
      const response = await fetchInvites();
      setInvites(response.data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to load invites.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInvites();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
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
    setSuccessMessage("");
    setLatestInviteLink("");

    if (!formData.email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await createInvite({
        email: formData.email.trim().toLowerCase(),
        role: formData.role,
      });

      setLatestInviteLink(response.data.inviteLink);
      setSuccessMessage("Invite created successfully.");
      setFormData({
        email: "",
        role: isManager ? "analyst" : formData.role,
      });

      await loadInvites();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to create invite.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyInviteLink() {
    if (!latestInviteLink) return;

    try {
      await navigator.clipboard.writeText(latestInviteLink);
      setSuccessMessage("Invite link copied.");
    } catch {
      setError("Failed to copy invite link.");
    }
  }

  const roleOptions = useMemo(() => {
    if (isManager) {
      return ["analyst"];
    }

    return ["admin", "manager", "analyst"];
  }, [isManager]);

  return (
    <div className="space-y-6">
      <section className="soft-card p-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-[28px] font-bold text-[#2a3655]">Invite User</h2>
          <p className="text-sm text-[#7c89a8]">
            Create an internal invite link for a new team member.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[1.5fr_1fr_auto]"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="newuser@example.com"
              className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              disabled={isManager}
              className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none disabled:opacity-70"
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
            >
              {submitting ? "Creating..." : "Create Invite"}
            </button>
          </div>
        </form>

        {error ? (
          <div className="mt-4 rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
            {error}
          </div>
        ) : null}

        {successMessage ? (
          <div className="mt-4 rounded-2xl bg-[#eaf7ef] px-4 py-3 text-sm font-medium text-[#57a773]">
            {successMessage}
          </div>
        ) : null}

        {latestInviteLink ? (
          <div className="mt-5 rounded-2xl bg-white/70 p-4">
            <div className="text-sm font-semibold text-[#4d5d7c]">
              Latest Invite Link
            </div>
            <div className="mt-2 break-all text-sm text-[#334155]">
              {latestInviteLink}
            </div>
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="mt-4 rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm font-semibold text-[#5f6f96] shadow-sm"
            >
              Copy Link
            </button>
          </div>
        ) : null}
      </section>

      <section className="soft-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[28px] font-bold text-[#2a3655]">
              Invite History
            </h2>
            <p className="mt-1 text-sm text-[#7c89a8]">
              Review pending, accepted, and expired invites.
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-[20px] bg-white/70">
          <table className="min-w-[1000px] text-left">
            <thead>
              <tr className="border-b border-[#edf2ff] text-sm text-[#8b98b6]">
                <th className="px-5 py-4 font-medium">Email</th>
                <th className="px-5 py-4 font-medium">Role</th>
                <th className="px-5 py-4 font-medium">Invited By</th>
                <th className="px-5 py-4 font-medium">Created</th>
                <th className="px-5 py-4 font-medium">Expires</th>
                <th className="px-5 py-4 font-medium">Accepted</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-5 py-5 text-sm text-[#7c89a8]" colSpan={7}>
                    Loading invites...
                  </td>
                </tr>
              ) : invites.length === 0 ? (
                <tr>
                  <td className="px-5 py-5 text-sm text-[#7c89a8]" colSpan={7}>
                    No invites found.
                  </td>
                </tr>
              ) : (
                invites.map((invite) => (
                  <tr
                    key={invite.id}
                    className="border-b border-[#f3f6ff] text-sm text-[#4d5d7c]"
                  >
                    <td className="px-5 py-5">{invite.email}</td>
                    <td className="px-5 py-5">{invite.role}</td>
                    <td className="px-5 py-5">{invite.invitedByName ?? "-"}</td>
                    <td className="px-5 py-5">
                      {new Date(invite.createdAt).toLocaleString()}
                    </td>
                    <td className="px-5 py-5">
                      {new Date(invite.expiresAt).toLocaleString()}
                    </td>
                    <td className="px-5 py-5">
                      {invite.acceptedAt
                        ? new Date(invite.acceptedAt).toLocaleString()
                        : "-"}
                    </td>
                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(
                          invite.status,
                        )}`}
                      >
                        {invite.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
