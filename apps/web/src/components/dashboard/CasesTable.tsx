import Link from "next/link";
import type { CaseRow } from "@/types/case";
import CaseRowActions from "@/components/dashboard/CaseRowActions";

type CasesTableProps = {
  rows: CaseRow[];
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

export default function CasesTable({ rows }: CasesTableProps) {
  return (
    <div className="overflow-x-auto rounded-[20px] bg-white/70">
      <table className="min-w-[1100px] text-left">
        <thead>
          <tr className="border-b border-[#edf2ff] text-sm text-[#8b98b6]">
            <th className="px-5 py-4 font-medium">Case ID</th>
            <th className="px-5 py-4 font-medium">Title</th>
            <th className="px-5 py-4 font-medium">Marketplace</th>
            <th className="px-5 py-4 font-medium">Status</th>
            <th className="px-5 py-4 font-medium">Priority</th>
            <th className="px-5 py-4 font-medium">Analyst</th>
            <th className="px-5 py-4 font-medium">Updated</th>
            <th className="px-5 py-4 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-[#f3f6ff] text-sm text-[#4d5d7c]"
            >
              <td className="px-5 py-5 font-medium">
                <Link
                  href={`/cases/${row.id}`}
                  className="transition hover:text-[#5b7cff]"
                >
                  #{row.id}
                </Link>
              </td>
              <td className="px-5 py-5">
                <Link
                  href={`/cases/${row.id}`}
                  className="transition hover:text-[#5b7cff]"
                >
                  {row.title}
                </Link>
              </td>
              <td className="px-5 py-5 font-semibold">{row.marketplace}</td>
              <td className="px-5 py-5">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(row.status)}`}
                >
                  {row.status}
                </span>
              </td>
              <td className="px-5 py-5">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityClass(row.priority)}`}
                >
                  {row.priority}
                </span>
              </td>
              <td className="px-5 py-5">{row.analyst}</td>
              <td className="px-5 py-5 text-[#7c89a8] ">{row.updatedAt}</td>
              <td className="px-5 py-5">
                <CaseRowActions caseId={row.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
