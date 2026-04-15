const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001/api";

export async function fetchCases(filters?: {
  search?: string;
  marketplace?: string;
  status?: string;
  priority?: string;
}) {
  const params = new URLSearchParams();

  if (filters?.search) params.set("search", filters.search);
  if (filters?.marketplace) params.set("marketplace", filters.marketplace);
  if (filters?.status) params.set("status", filters.status);
  if (filters?.priority) params.set("priority", filters.priority);

  const queryString = params.toString();
  const url = queryString
    ? `${API_BASE_URL}/cases?${queryString}`
    : `${API_BASE_URL}/cases`;

  console.log("fetchCases url =", url);

  const res = await fetch(url, {
    cache: "no-store",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch cases");
  }

  return res.json();
}

export async function fetchCaseById(id: string) {
  const res = await fetch(`${API_BASE_URL}/cases/${id}`, {
    cache: "no-store",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch case detail");
  }

  return res.json();
}
export async function login(payload: { email: string; password: string }) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Login failed");
  }
  return res.json();
}
export async function logout() {
  const res = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Logout failed");
  }
  return res.json();
}

export async function fetchMe() {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch user info");
  }
  return res.json();
}

export async function createCase(payload: {
  title: string;
  marketplace: string;
  priority: string;
  analyst: string;
  description: string;
}) {
  const res = await fetch(`${API_BASE_URL}/cases`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      ...payload,
      status: "Open",
      updatedAt: "Just now",
      evidenceCount: 0,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to create case");
  }

  return res.json();
}

export async function updateCase(
  id: string,
  payload: {
    title: string;
    marketplace: string;
    status: string;
    priority: string;
    analyst: string;
    description: string;
  },
) {
  const res = await fetch(`${API_BASE_URL}/cases/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      ...payload,
      updatedAt: "Just now",
      submittedAt: null,
      evidenceCount: 0,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to update case");
  }

  return res.json();
}

export async function deleteCase(id: string) {
  const res = await fetch(`${API_BASE_URL}/cases/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Failed to delete case");
  }
  return res.json();
}

export async function fetchAnalysts() {
  const res = await fetch(`${API_BASE_URL}/users/analysts`, {
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch analysts");
  }
  return res.json();
}

export async function assignCase(id: string, analystUserId: number) {
  const res = await fetch(`${API_BASE_URL}/cases/${id}/assign`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      analystUserId,
    }),
  });
  if (!res.ok) {
    throw new Error("Failed to assign case");
  }
  return res.json();
}

export async function updateCaseStatus(id: string, status: string) {
  const res = await fetch(`${API_BASE_URL}/cases/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      status,
    }),
  });
  if (!res.ok) {
    throw new Error("Failed to update case status");
  }
  return res.json();
}

export async function fetchCasesActivities(id: string) {
  const res = await fetch(`${API_BASE_URL}/cases/${id}/activities`, {
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch case activities");
  }
  return res.json();
}

export async function createInvite(payload: { email: string; role: string }) {
  const res = await fetch(`${API_BASE_URL}/invites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Failed to create invite");
  }
  return res.json();
}
export async function fetchInvites() {
  const res = await fetch(`${API_BASE_URL}/invites`, {
    credentials: "include",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch invites");
  }
  return data;
}

export async function fetchInviteByToken(token: string) {
  const res = await fetch(`${API_BASE_URL}/invites/${token}`, {
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch invite");
  }
  return res.json();
}
export async function registerByInvite(payload: {
  token: string;
  name: string;
  password: string;
}) {
  const res = await fetch(`${API_BASE_URL}/auth/register-by-invite`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Failed to register by invite");
  }
  return res.json();
}

export async function fetchUsers() {
  const res = await fetch(`${API_BASE_URL}/users`, {
    credentials: "include",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch users");
  }
  return data;
}

export async function submitCaseToMarketplace(caseId: string) {
  const res = await fetch(`${API_BASE_URL}/marketplace/submit/${caseId}`, {
    method: "POST",
    credentials: "include",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || "Failed to submit case to marketplace");
  }
  return data;
}
