"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminThemeProvider } from "@/lib/admin/theme";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdmin } from "@/lib/admin/useAdmin";
import { ADMIN_LOGIN_PATH, isAdminLoginPath } from "@/lib/admin/paths";
import { Loader2 } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminThemeProvider>
      <AdminGate>{children}</AdminGate>
    </AdminThemeProvider>
  );
}

function AdminGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginRoute = isAdminLoginPath(pathname);
  const { loading, user, isAdmin } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (loading || isLoginRoute) return;
    if (!user || !isAdmin) router.replace(ADMIN_LOGIN_PATH);
  }, [loading, user, isAdmin, isLoginRoute, router]);

  if (isLoginRoute) {
    return <div className="min-h-screen bg-background text-foreground">{children}</div>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
