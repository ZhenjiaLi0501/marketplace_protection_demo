import { recentCases } from "@/lib/mock-data";
import { fetchCases } from "@/lib/api";

type RecentCase = {
  id: number;
  title: string;
  marketplace: string;
  status: string;
  priority: string;
  analyst: string;
};
type RecentCaseCardProps = {
  rows: RecentCase[];
};

function statusClass(status: string) {
  switch (status) {
    case "Open":
      return "bg-[#eaf7ef] text-[#5ca77b]";
    case "Under Review":
      return "bg-[#eef0ff] text-[#6f7ff2]";
    case "Submitted":
      return "bg-[#eef0ff] text-[#6f7ff2]";
    case "Resolved":
      return "bg-[#edf4ff] text-[#6d8ef2]";
    case "Rejected":
      return "bg-[#fff1df] text-[#f0a437]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

function priorityClass(priority: string) {
  switch (priority) {
    case "High":
      return "bg-[#ffe8e8] text-[#ff6b6b]";
    case "Medium":
      return "bg-[#e9f7ef] text-[#61b082]";
    case "Low":
      return "bg-[#edf2ff] text-[#7b90e8]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

export default async function RecentCasesCard({ rows }: RecentCaseCardProps) {
  return (
    <section className="soft-card p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <h2 className="text-[30px] font-bold text-[#2a3655]">Recent Cases</h2>

        <div className="flex flex-wrap items-center gap-3">
          <select className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none">
            <option>Assignees Any</option>
          </select>

          <button className="rounded-2xl bg-gradient-to-r from-[#6183ff] to-[#7d99ff] px-5 py-3 text-sm font-semibold text-white shadow-md">
            + Now Case
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <select className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none">
          <option>All Cases</option>
        </select>
        <select className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none">
          <option>Amazon</option>
        </select>
        <select className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none">
          <option>Ebay</option>
        </select>
        <select className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none">
          <option>Status</option>
        </select>
        <select className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none">
          <option>Updated</option>
        </select>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[20px] bg-white/70">
        <table className="min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-[#edf2ff] text-sm text-[#8b98b6]">
              <th className="px-5 py-4 font-medium">Case ID</th>
              <th className="px-5 py-4 font-medium">Title</th>
              <th className="px-5 py-4 font-medium">Marketplace</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Priority</th>
              <th className="px-5 py-4 font-medium">Analyst</th>
              <th className="px-5 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-[#f3f6ff] text-sm text-[#4d5d7c]"
              >
                <td className="px-5 py-5 font-medium">#{row.id}</td>
                <td className="px-5 py-5">{row.title}</td>
                <td className="px-5 py-5 font-semibold">{row.marketplace}</td>
                <td className="px-5 py-5">{row.status}</td>
                <td className="px-5 py-5">{row.priority}</td>
                <td className="px-5 py-5">{row.analyst}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
