import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { AdminThemeProvider } from "@/lib/admin/theme";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdmin } from "@/lib/admin/useAdmin";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  ssr: false,
  component: AdminLayout,
  head: () => ({ meta: [{ title: "Admin — Astley Home" }, { name: "robots", content: "noindex,nofollow" }] }),
});

function AdminLayout() {
  return (
    <AdminThemeProvider>
      <AdminGate />
    </AdminThemeProvider>
  );
}

function AdminGate() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLoginRoute = pathname === "/admin/login";
  const { loading, user, isAdmin } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading || isLoginRoute) return;
    if (!user || !isAdmin) navigate({ to: "/admin/login" });
  }, [loading, user, isAdmin, isLoginRoute, navigate]);

  if (isLoginRoute) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Outlet />
      </div>
    );
  }

  if (loading || !user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AdminShell>
      <Outlet />
    </AdminShell>
  );
}