"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { login } from "@/lib/api";
import { saveAuthUser } from "@/lib/auth-client";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    try {
      setIsSubmitting(true);

      const response = await login(formData);

      saveAuthUser(response.user);

      const redirect = searchParams.get("redirect") || "/dashboard";
      router.push(redirect);
      router.refresh();
    } catch (error) {
      setError("Invalid email or password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#dfe7ff_0%,transparent_30%),radial-gradient(circle_at_bottom_right,#e8edff_0%,transparent_25%),linear-gradient(135deg,#eef2ff_0%,#f7f9ff_45%,#eef3ff_100%)] px-4">
      <div className="glass-card w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-[#24314f]">Login</h1>
        <p className="mt-2 text-sm text-[#7c89a8]">
          Sign in to the Marketplace Brand Protection Platform.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4d5d7c]">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@example.com"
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
              placeholder="Enter password"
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
            disabled={isSubmitting}
            className="w-full rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 rounded-2xl bg-white/60 p-4 text-sm text-[#5f6f96]">
          <div className="font-semibold">Test Accounts</div>
          <div className="mt-2">admin@example.com / Admin123!</div>
          <div>manager@example.com / Manager123!</div>
          <div>analyst@example.com / Analyst123!</div>
        </div>
      </div>
    </main>
  );
}
