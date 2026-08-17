import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdmin, ROLE_LABELS } from "@/lib/admin/useAdmin";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { user, roles, refresh } = useAdmin();
  const [grantEmail, setGrantEmail] = useState("");
  const [grantRole, setGrantRole] = useState<keyof typeof ROLE_LABELS>("product_manager");
  const [busy, setBusy] = useState(false);

  const isSuper = roles.includes("super_admin");

  const grant = async () => {
    if (!isSuper) return toast.error("Only Super Admins can grant roles");
    if (!grantEmail) return;
    setBusy(true);
    // Find user via profiles table
    const { data: prof } = await supabase.from("profiles").select("id").eq("email", grantEmail).maybeSingle();
    if (!prof) { setBusy(false); return toast.error("User must sign up first."); }
    const { error } = await supabase.from("user_roles").insert({ user_id: prof.id, role: grantRole as never });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success(`Granted ${ROLE_LABELS[grantRole]} to ${grantEmail}`);
    setGrantEmail("");
  };

  return (
    <div>
      <PageHeader title="Settings" description="Manage admin team, store info, and integrations." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> Your account</h3>
          <div className="text-sm"><span className="text-muted-foreground">Email:</span> {user?.email}</div>
          <div className="text-sm">
            <span className="text-muted-foreground">Roles:</span>{" "}
            {roles.length === 0 ? <em>none</em> : roles.map((r) => ROLE_LABELS[r]).join(", ")}
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg">Grant a role</h3>
          {!isSuper ? (
            <p className="text-sm text-muted-foreground">Only Super Admins can grant roles to other users.</p>
          ) : (
            <>
              <div className="space-y-1.5">
                <Label>User email</Label>
                <Input value={grantEmail} onChange={(e) => setGrantEmail(e.target.value)} placeholder="user@example.com" />
              </div>
              <div className="space-y-1.5">
                <Label>Role</Label>
                <select
                  value={grantRole}
                  onChange={(e) => setGrantRole(e.target.value as keyof typeof ROLE_LABELS)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                >
                  {Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <Button onClick={grant} disabled={busy} className="gap-2">
                {busy && <Loader2 className="w-4 h-4 animate-spin" />} Grant role
              </Button>
              <Button variant="outline" onClick={refresh}>Refresh my roles</Button>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}