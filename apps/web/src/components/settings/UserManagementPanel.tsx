"use client";

import { useEffect, useState } from "react";
import { fetchUsers } from "@/lib/api";

type UserRow = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "manager" | "analyst";
  createdAt: string;
};

function roleClass(role: UserRow["role"]) {
  switch (role) {
    case "admin":
      return "bg-[#ffe8e8] text-[#d94b4b]";
    case "manager":
      return "bg-[#fff4df] text-[#d9902f]";
    case "analyst":
      return "bg-[#edf2ff] text-[#5b7cff]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

export default function UserManagementPanel() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        const response = await fetchUsers();
        if (!active) return;
        setUsers(response.data);
      } catch (error) {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Failed to load users.";
        setError(message);
      } finally {
        if (!active) return;
        setLoading(false);
      }
    }

    loadUsers();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="soft-card p-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-[28px] font-bold text-[#2a3655]">User Directory</h2>
        <p className="text-sm text-[#7c89a8]">
          Review internal platform users and their access roles.
        </p>
      </div>

      {error ? (
        <div className="mt-5 rounded-2xl bg-[#ffe8e8] px-4 py-3 text-sm font-medium text-[#d94b4b]">
          {error}
        </div>
      ) : null}

      <div className="mt-6 overflow-x-auto rounded-[20px] bg-white/70">
        <table className="min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-[#edf2ff] text-sm text-[#8b98b6]">
              <th className="px-5 py-4 font-medium">Name</th>
              <th className="px-5 py-4 font-medium">Email</th>
              <th className="px-5 py-4 font-medium">Role</th>
              <th className="px-5 py-4 font-medium">Created</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-5 py-5 text-sm text-[#7c89a8]">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-5 text-sm text-[#7c89a8]">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-[#f3f6ff] text-sm text-[#4d5d7c]"
                >
                  <td className="px-5 py-5 font-medium">{user.name}</td>
                  <td className="px-5 py-5">{user.email}</td>
                  <td className="px-5 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${roleClass(
                        user.role,
                      )}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-5 text-[#7c89a8]">
                    {new Date(user.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
