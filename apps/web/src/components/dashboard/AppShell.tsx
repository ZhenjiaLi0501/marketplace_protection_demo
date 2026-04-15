import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen p-5 md:p-8">
      <div className="glass-card mx-auto flex min-h-[calc(100vh-40px)] max-w-[1600px] overflow-hidden">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopHeader />

          <main className="flex-1 p-6 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}