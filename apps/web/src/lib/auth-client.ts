export type AppUserRole = "admin" | "manager" | "analyst";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: AppUserRole;
};
const TOKEN_KEY = "auth_token";

const USER_KEY = "auth_user";

export function saveAuthUser(user: AuthUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthUser;
  } catch (error) {
    console.error("Failed to parse auth user from localStorage:", error);
    return null;
  }
}

export function clearAuthSession() {
  localStorage.removeItem(USER_KEY);
}

export function isRoleAllowed(
  role: AppUserRole | undefined,
  allowedRoles: AppUserRole[],
) {
  if (!role) return false;
  return allowedRoles.includes(role);
}
