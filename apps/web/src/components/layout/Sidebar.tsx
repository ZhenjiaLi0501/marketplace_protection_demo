import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Cases", href: "/cases" },
  { label: "Evidence", href: "/evidence" },
  { label: "Search", href: "/search" },
  { label: "User Management", href: "/users" },
  { label: "Integrations", href: "/integrations" },
  { label: "Audit Log", href: "/audit-log" },
  { label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white xl:block">
      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-lg font-bold text-slate-800">
          Marketplace Brand Protection
        </h2>
        <p className="mt-1 text-sm text-slate-500">Internal Dashboard</p>
      </div>

      <nav className="space-y-1 p-4">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
