import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create Account — Astley Home Interiors" }, { name: "robots", content: "noindex" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <>
      <PageHero eyebrow="Account" title="Create an account" sub="Save your favourites and track every commission." />
      <div className="max-w-md mx-auto px-6 py-20">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">First name</label>
              <input className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Last name</label>
              <input className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</label>
            <input type="email" required className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Password</label>
            <input type="password" required className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary" />
          </div>
          <Button type="submit" size="lg" className="w-full uppercase tracking-[0.2em]">Create account</Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground text-center">
          Already have an account? <Link to="/login" className="text-primary story-link">Sign in</Link>
        </p>
      </div>
    </>
  );
}