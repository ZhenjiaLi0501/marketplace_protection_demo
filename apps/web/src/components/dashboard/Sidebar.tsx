"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { title } from "process";

const items = [
  { title: "Dashboard", href: "/dashboard" },
  { title: "Cases", href: "/cases" },
  { title: "Evidence", href: "/evidence" },
  { title: "Search", href: "/search" },
  { title: "User Management", href: "/users" },
  { title: "Integrations", href: "/integrations" },
  { title: "Audit Log", href: "/audit-log" },
  { title: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-[250px] shrink-0 bg-gradient-to-b from-[#edf2ff] to-[#e8eeff] xl:flex xl:flex-col">
      <div className="px-8 pb-6 pt-8">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#5b7cff] to-[#77a7ff] shadow-md" />
          <div>
            <div className="text-[22px] font-bold leading-none text-[#24314f]">
              Marketplace
            </div>
            <div className="mt-1 text-sm text-[#7c89a8]">Brand Protection</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-5">
        {items.map((item, index) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center rounded-2xl px-5 py-4 text-[15px] font-medium transition ${
                active
                  ? "bg-gradient-to-r from-[#6183ff] to-[#7f9bff] text-white shadow-lg"
                  : "text-[#5f6f96] hover:bg-white/70"
              }`}
            >
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="p-5">
        <div className="soft-card p-4">
          <div className="text-base font-semibold text-[#2b3a5a]">BullMQ</div>
          <div className="mt-1 text-sm text-[#7c89a8]">5 jobs in queue</div>
        </div>
      </div>
    </aside>
  );
}
