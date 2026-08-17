"use client";

import { useCallback, useEffect, useState } from "react";
import {
  adminApiFetch,
  clearAdminSession,
  readAdminSession,
  writeAdminSession,
  type AdminSessionUser,
} from "@/lib/admin/session";

export type AppRole =
  | "super_admin"
  | "content_manager"
  | "product_manager"
  | "order_manager"
  | "customer_support"
  | "marketing_manager";

export const ROLE_LABELS: Record<AppRole, string> = {
  super_admin: "Super Admin",
  content_manager: "Content Manager",
  product_manager: "Product Manager",
  order_manager: "Order Manager",
  customer_support: "Customer Support",
  marketing_manager: "Marketing Manager",
};

export interface AdminState {
  loading: boolean;
  user: AdminSessionUser | null;
  roles: AppRole[];
  isAdmin: boolean;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
}

export function useAdmin(): AdminState {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AdminSessionUser | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);

  const applyLocal = useCallback(() => {
    const session = readAdminSession();
    if (!session) {
      setUser(null);
      setRoles([]);
      return false;
    }
    setUser(session.user);
    setRoles((session.roles || []) as AppRole[]);
    return true;
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const local = readAdminSession();
      if (!local?.token) {
        setUser(null);
        setRoles([]);
        return;
      }

      // Optimistic UI from local storage
      setUser(local.user);
      setRoles((local.roles || []) as AppRole[]);

      const result = await adminApiFetch<{
        user: AdminSessionUser;
        roles: AppRole[];
      }>("/api/admin/me");

      if (!result.ok) {
        if (result.status === 401 || result.status === 403) {
          clearAdminSession();
          setUser(null);
          setRoles([]);
        }
        return;
      }

      writeAdminSession({
        token: local.token,
        user: result.data.user,
        roles: result.data.roles,
      });
      setUser(result.data.user);
      setRoles(result.data.roles);
    } catch (err) {
      console.error("[useAdmin] failed to load session:", err);
      applyLocal();
    } finally {
      setLoading(false);
    }
  }, [applyLocal]);

  const signOut = useCallback(async () => {
    await adminApiFetch("/api/admin/logout", { method: "POST" });
    clearAdminSession();
    setUser(null);
    setRoles([]);
  }, []);

  useEffect(() => {
    void load();
    const onChange = () => {
      void load();
    };
    window.addEventListener("astley-admin-session", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("astley-admin-session", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [load]);

  return {
    loading,
    user,
    roles,
    isAdmin: roles.length > 0,
    refresh: load,
    signOut,
  };
}

export function hasAnyRole(roles: AppRole[], required: AppRole[]): boolean {
  if (roles.includes("super_admin")) return true;
  return required.some((r) => roles.includes(r));
}
