import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In — Astley Home Interiors" }, { name: "robots", content: "noindex" }] }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <>
      <PageHero eyebrow="Account" title="Sign in" sub="Access your orders, commissions and wishlist." />
      <div className="max-w-md mx-auto px-6 py-20">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</label>
            <input type="email" required className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Password</label>
            <input type="password" required className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary" />
          </div>
          <Button type="submit" size="lg" className="w-full uppercase tracking-[0.2em]">Sign in</Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground text-center">
          New to Astley? <Link to="/register" className="text-primary story-link">Create an account</Link>
        </p>
      </div>
    </>
  );
}