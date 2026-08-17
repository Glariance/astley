/** Normalize pathname for comparisons (Next.js trailingSlash: true). */
export function normalizePath(path: string) {
  if (!path || path === "/") return "/";
  return path.replace(/\/$/, "");
}

export function isAdminLoginPath(path: string) {
  return normalizePath(path) === "/admin/login";
}

export const ADMIN_LOGIN_PATH = "/admin/login/";
