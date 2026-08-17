"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, Loader2, Shield } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { imgSrc } from "@/lib/img";
import heroInterior from "@/assets/hero-living.webp";
import { toast } from "sonner";
import {
  adminApiFetch,
  readAdminSession,
  writeAdminSession,
  type AdminSessionUser,
} from "@/lib/admin/session";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"signin" | "reset">("signin");
  const [signup, setSignup] = useState(false);

  useEffect(() => {
    const session = readAdminSession();
    if (session?.roles?.length) {
      router.push("/admin/");
    }
  }, [router]);

  const persistAndEnter = (payload: {
    token: string;
    user: AdminSessionUser;
    roles: string[];
  }) => {
    writeAdminSession({
      token: payload.token,
      user: payload.user,
      roles: payload.roles,
    });
    if (!remember) {
      // Keep for this tab only by clearing on unload
      window.addEventListener(
        "beforeunload",
        () => {
          localStorage.removeItem("astley-admin-session");
        },
        { once: true },
      );
    }
    toast.success("Welcome");
    router.push("/admin/");
  };

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Enter email and password");
    setLoading(true);

    const path = signup ? "/api/admin/signup" : "/api/admin/login";
    const result = await adminApiFetch<{
      token: string;
      user: AdminSessionUser;
      roles: string[];
    }>(path, {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        full_name: "Astley Super Admin",
      }),
    });

    setLoading(false);
    if (!result.ok) return toast.error(result.error);
    persistAndEnter(result.data);
  };

  const reset = async (e: React.FormEvent) => {
    e.preventDefault();
    toast.message("Password reset for MySQL admin is managed by a Super Admin.");
    setMode("signin");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:relative lg:flex lg:min-h-screen lg:flex-col lg:justify-between overflow-hidden text-primary-foreground p-12">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${imgSrc(heroInterior)})` }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-ink/88 via-primary/72 to-ink/82"
          aria-hidden
        />
        <div className="relative z-10">
          <BrandLogo variant="footer" href="/" className="items-start" imgClassName="h-28" />
        </div>
        <div className="relative z-10">
          <h1 className="font-display text-5xl leading-tight">Admin Control Center</h1>
          <p className="mt-4 text-primary-foreground/85 max-w-md leading-relaxed">
            Manage products, orders, customers and content for Astley Home Interiors.
          </p>
        </div>
        <div className="relative z-10 text-xs text-primary-foreground/70">© Astley Home Interiors</div>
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
              ? signup
                ? "The first account becomes the Super Admin."
                : "Enter your credentials to access the dashboard."
              : "Ask a Super Admin to reset your MySQL password."}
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
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-11"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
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
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : mode === "signin" ? (
                signup ? (
                  "Create account"
                ) : (
                  "Sign in securely"
                )
              ) : (
                "Back to sign in"
              )}
            </Button>
            {mode === "signin" && (
              <button
                type="button"
                onClick={() => setSignup((s) => !s)}
                className="text-sm text-muted-foreground hover:text-foreground w-full text-center"
              >
                {signup
                  ? "← Already have an account? Sign in"
                  : "First time? Create the initial admin account"}
              </button>
            )}
            {mode === "reset" && (
              <button
                type="button"
                onClick={() => setMode("signin")}
                className="text-sm text-muted-foreground hover:text-foreground w-full text-center"
              >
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
