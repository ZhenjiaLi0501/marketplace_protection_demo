import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_BASE_URL =
  process.env.INTERNAL_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:5001/api";

async function serverFetch(path: string) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const res = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    headers: {
      Cookie: cookieHeader,
    },
  });
  if (res.status === 401) {
    redirect(`/login`);
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }
  return res.json();
}
export async function fetchCasesServer(filters?: {
  search?: string;
  marketplace?: string;
  status?: string;
  priority?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.search) {
    params.set("search", filters.search);
  }
  if (filters?.marketplace) {
    params.set("marketplace", filters.marketplace);
  }
  if (filters?.status) {
    params.set("status", filters.status);
  }
  if (filters?.priority) {
    params.set("priority", filters.priority);
  }
  const qs = params.toString();
  return serverFetch(qs ? `/cases?${qs}` : `/cases`);
}

export async function fetchCaseByIdServer(id: string) {
  return serverFetch(`/cases/${id}`);
}
export async function fetchDashboardSummaryServer() {
  return serverFetch(`/dashboard/summary`);
}
export async function fetchCaseActivitiesServer(Id: string) {
  return serverFetch(`/cases/${Id}/activities`);
}
