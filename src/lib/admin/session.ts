export type AdminSessionUser = {
  id: string;
  email: string;
  full_name?: string | null;
};

export type AdminSession = {
  token: string;
  user: AdminSessionUser;
  roles: string[];
};

const STORAGE_KEY = "astley-admin-session";

export function getAdminApiBase() {
  return (
    process.env.NEXT_PUBLIC_ADMIN_API_URL?.replace(/\/$/, "") ||
    "http://127.0.0.1:8787"
  );
}

export function readAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    if (!parsed?.token || !parsed?.user?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeAdminSession(session: AdminSession) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event("astley-admin-session"));
}

export function clearAdminSession() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("astley-admin-session"));
}

export async function adminApiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<{ ok: true; data: T } | { ok: false; error: string; status: number }> {
  const base = getAdminApiBase();
  const session = readAdminSession();
  const headers = new Headers(init.headers || {});
  headers.set("Content-Type", "application/json");
  if (session?.token) headers.set("Authorization", `Bearer ${session.token}`);

  try {
    const res = await fetch(`${base}${path}`, { ...init, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: (data as { error?: string }).error || "Request failed",
      };
    }
    return { ok: true, data: data as T };
  } catch {
    return {
      ok: false,
      status: 0,
      error:
        "Cannot reach admin API. Start it with: npm run admin:api",
    };
  }
}
