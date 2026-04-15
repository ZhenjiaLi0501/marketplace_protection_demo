"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchInviteByToken, fetchMe, registerByInvite } from "@/lib/api";
import { saveAuthUser } from "@/lib/auth-client";

type RegisterInviteFormProps = {
  token: string;
};
type InviteInfo = {
  email: string;
  role: string;
  expiresAt: string;
};

export default function RegisiterInviteForm({
  token,
}: RegisterInviteFormProps) {
  const router = useRouter();
  const [inviteInfo, setInviteInfo] = useState<InviteInfo | null>(null);
  const [loadingInvite, setLoadingInvite] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadInvite() {
      if (!token) {
        setError("Invalid token is missing.");
        setLoadingInvite(false);
        return;
      }
      try {
        const response = await fetchInviteByToken(token);
        if (!active) return;
        setInviteInfo(response.data);
      } catch (err) {
        if (!active) return;
        setError("This invite is invalid or has expired.");
      } finally {
        if (!active) return;
        setLoadingInvite(false);
      }
    }
    loadInvite();
    return () => {
      active = false;
    };
  }, [token]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      setSubmitting(true);
      const response = await registerByInvite({
        token,
        name: formData.name,
        password: formData.password,
      });
      saveAuthUser(response.user);
      try {
        const meResponse = await fetchMe();
        saveAuthUser(meResponse.data);
      } catch {}
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Failed to register. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#dfe7ff_0%,transparent_30%),radial-gradient(circle_at_bottom_right,#e8edff_0%,transparent_25%),linear-gradient(135deg,#eef2ff_0%,#f7f9ff_45%,#eef3ff_100%)] px-4">
      <div className="glass-card w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-[#24314f]">
          Complete Registration
        </h1>
        <p className="mt-2 text-sm text-[#7c89a8]">
          This registration is available only through an internal invite.
        </p>

        {loadingInvite ? (
          <div className="mt-6 text-sm text-[#5f6f96]">Loading invite...</div>
        ) : error && !inviteInfo ? (
          <div className="mt-6 rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
            {error}
          </div>
        ) : inviteInfo ? (
          <>
            <div className="mt-6 rounded-2xl bg-white/60 p-4 text-sm text-[#5f6f96]">
              <div>
                <span className="font-semibold">Email:</span> {inviteInfo.email}
              </div>
              <div className="mt-1">
                <span className="font-semibold">Role:</span> {inviteInfo.role}
              </div>
              <div className="mt-1">
                <span className="font-semibold">Expires:</span>{" "}
                {new Date(inviteInfo.expiresAt).toLocaleString()}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full rounded-2xl border border-white/50 bg-white/70 px-4 py-3 text-sm text-[#334155] outline-none"
                />
              </div>

              {error ? (
                <div className="rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
              >
                {submitting ? "Creating account..." : "Complete Registration"}
              </button>
            </form>
          </>
        ) : null}
      </div>
    </main>
  );
}
