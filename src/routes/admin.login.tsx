import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Loader2, Shield } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"signin" | "reset">("signin");
  const [signup, setSignup] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: rows } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
      if (rows && rows.length > 0) navigate({ to: "/admin" });
    });
  }, [navigate]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Enter email and password");
    setLoading(true);
    let userId: string | undefined;
    if (signup) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + "/admin/login" },
      });
      if (error) { setLoading(false); return toast.error(error.message); }
      userId = data.user?.id;
      if (!data.session) {
        // need to sign in if email confirmation is required
        const r = await supabase.auth.signInWithPassword({ email, password });
        if (r.error) { setLoading(false); return toast.error(r.error.message); }
        userId = r.data.user?.id;
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { setLoading(false); return toast.error(error.message); }
      userId = data.user?.id;
    }
    if (!userId) { setLoading(false); return toast.error("Sign-in failed"); }

    // Try to claim super admin if none exist yet (no-op if there's already one)
    try { await supabase.rpc("claim_super_admin"); } catch { /* ignore */ }

    // Re-check roles
    const { data: rows } = await supabase.from("user_roles").select("role").eq("user_id", userId);
    if (!rows || rows.length === 0) {
      setLoading(false);
      await supabase.auth.signOut();
      return toast.error("This account has no admin access. Ask a Super Admin to grant a role.");
    }
    toast.success("Welcome");
    navigate({ to: "/admin" });
    return;
  };

  // legacy fallback (kept to satisfy older callers — unused)
  const _unused = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoading(false);
      return toast.error(error.message);
    }
    const { data: rows } = await supabase.from("user_roles").select("role").eq("user_id", data.user!.id);
    if (!rows || rows.length === 0) {
      setLoading(false);
      await supabase.auth.signOut();
      return toast.error("This account has no admin access.");
    }
    toast.success("Welcome back");
    navigate({ to: "/admin" });
  };

  const reset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Enter your email");
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/admin/login",
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Check your email for a reset link.");
    setMode("signin");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-primary via-primary-glow to-secondary text-primary-foreground p-12">
        <div className="font-display text-2xl">Astley Home</div>
        <div>
          <h1 className="font-display text-5xl leading-tight">Admin Control Center</h1>
          <p className="mt-4 text-primary-foreground/80 max-w-md">
            Manage products, orders, customers and content for Astley Home Interiors.
          </p>
        </div>
        <div className="text-xs text-primary-foreground/70">© Astley Home Interiors</div>
      </div>

      <div className="flex items-center justify-center p-6 lg:p-12 bg-background">
        <Card className="w-full max-w-md p-8 border border-border">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Admin Portal</span>
          </div>
          <h2 className="font-display text-3xl text-foreground">
            {mode === "signin" ? (signup ? "Create admin account" : "Sign in") : "Reset password"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "signin"
              ? (signup
                  ? "The first account becomes the Super Admin."
                  : "Enter your credentials to access the dashboard.")
              : "We'll email you a password reset link."}
          </p>

          <form onSubmit={mode === "signin" ? signIn : reset} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@astleyhome.com"
              />
            </div>
            {mode === "signin" && (
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            )}
            {mode === "signin" && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <Checkbox checked={remember} onCheckedChange={(v) => setRemember(!!v)} />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setMode("reset")}
                >
                  Forgot password?
                </button>
              </div>
            )}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : mode === "signin" ? (signup ? "Create account" : "Sign in securely") : "Send reset link"}
            </Button>
            {mode === "signin" && (
              <button
                type="button"
                onClick={() => setSignup((s) => !s)}
                className="text-sm text-muted-foreground hover:text-foreground w-full text-center"
              >
                {signup ? "← Already have an account? Sign in" : "First time? Create the initial admin account"}
              </button>
            )}
            {mode === "reset" && (
              <button type="button" onClick={() => setMode("signin")} className="text-sm text-muted-foreground hover:text-foreground w-full text-center">
                ← Back to sign in
              </button>
            )}
          </form>

          <p className="mt-6 text-xs text-muted-foreground text-center">
            Need access? Ask a Super Admin to invite you.
          </p>
        </Card>
      </div>
    </div>
  );
}