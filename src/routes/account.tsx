import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { PageHero } from "@/components/PageHero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/lib/cart";

const fmtMoney = (amount: number, currency = "₹") =>
  `${currency}${(amount ?? 0).toLocaleString()}`;
import {
  User as UserIcon, Package, Search, Heart, MapPin, KeyRound, LogOut,
  LayoutDashboard, Trash2, ShoppingCart, Loader2, CheckCircle2, Clock, Truck,
} from "lucide-react";

export const Route = createFileRoute("/account")({
  ssr: false,
  head: () => ({ meta: [{ title: "My Account — Astley" }, { name: "robots", content: "noindex" }] }),
  component: AccountPage,
});

type Profile = { id: string; email: string | null; full_name: string | null; avatar_url: string | null };
type Order = {
  id: string; order_number: string; status: string; payment_status: string | null;
  total: number; subtotal: number; tax: number; shipping_fee: number;
  created_at: string; shipping_address: any; billing_address: any;
};

function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <PageHero eyebrow="My Astley" title={user ? "My Account" : "Sign in to Astley"} sub={user ? "Manage your profile, orders and wishlist." : "Access your orders, commissions and saved pieces."} />
      {user ? <Portal user={user} /> : <AuthPanel />}
    </>
  );
}

/* ---------------- Auth (signed-out) ---------------- */
function AuthPanel() {
  return (
    <section className="max-w-md mx-auto px-6 py-16">
      <Tabs defaultValue="signin">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="signin">Sign in</TabsTrigger>
          <TabsTrigger value="signup">Create account</TabsTrigger>
        </TabsList>
        <TabsContent value="signin" className="mt-6"><SignInForm /></TabsContent>
        <TabsContent value="signup" className="mt-6"><SignUpForm /></TabsContent>
      </Tabs>
    </section>
  );
}

function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back");
  };
  const onReset = async () => {
    if (!email) return toast.error("Enter your email first");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/account" });
    if (error) return toast.error(error.message);
    toast.success("Password reset link sent");
  };
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div><Label htmlFor="si-email">Email</Label><Input id="si-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div><Label htmlFor="si-pw">Password</Label><Input id="si-pw" type="password" required value={password} onChange={e => setPassword(e.target.value)} /></div>
      <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Sign in</Button>
      <button type="button" onClick={onReset} className="text-xs text-muted-foreground hover:text-primary block mx-auto">Forgot password?</button>
    </form>
  );
}

function SignUpForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName }, emailRedirectTo: window.location.origin + "/account" },
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Check your email to confirm your account");
  };
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div><Label htmlFor="su-name">Full name</Label><Input id="su-name" required value={fullName} onChange={e => setFullName(e.target.value)} /></div>
      <div><Label htmlFor="su-email">Email</Label><Input id="su-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div><Label htmlFor="su-pw">Password</Label><Input id="su-pw" type="password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} /></div>
      <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Create account</Button>
    </form>
  );
}

/* ---------------- Portal (signed-in) ---------------- */
function Portal({ user }: { user: User }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "Profile", icon: UserIcon },
    { id: "orders", label: "Orders", icon: Package },
    { id: "tracking", label: "Track order", icon: Search },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "password", label: "Password", icon: KeyRound },
  ];

  return (
    <section className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-12">
      <Tabs value={tab} onValueChange={setTab} className="grid lg:grid-cols-[260px_1fr] gap-8">
        <aside className="space-y-2">
          <Card>
            <CardContent className="p-5 flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.user_metadata?.avatar_url} />
                <AvatarFallback>{(user.user_metadata?.full_name || user.email || "?").slice(0,1).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{user.user_metadata?.full_name || "Welcome"}</div>
                <div className="text-xs text-muted-foreground truncate">{user.email}</div>
              </div>
            </CardContent>
          </Card>
          <TabsList className="flex lg:flex-col h-auto bg-transparent p-0 gap-1 w-full overflow-x-auto lg:overflow-visible">
            {tabs.map(t => (
              <TabsTrigger key={t.id} value={t.id} className="justify-start w-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary gap-2 px-3 py-2">
                <t.icon className="h-4 w-4" /> {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <Button variant="outline" onClick={signOut} className="w-full justify-start gap-2"><LogOut className="h-4 w-4" /> Sign out</Button>
        </aside>

        <div>
          <TabsContent value="overview"><Overview user={user} onJump={setTab} /></TabsContent>
          <TabsContent value="profile"><ProfileTab user={user} /></TabsContent>
          <TabsContent value="orders"><OrdersTab user={user} /></TabsContent>
          <TabsContent value="tracking"><TrackTab /></TabsContent>
          <TabsContent value="addresses"><AddressTab user={user} /></TabsContent>
          <TabsContent value="wishlist"><WishlistTab /></TabsContent>
          <TabsContent value="password"><PasswordTab /></TabsContent>
        </div>
      </Tabs>
    </section>
  );
}

/* ---------------- Hooks ---------------- */
function useProfile(user: User) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from("profiles").select("id,email,full_name,avatar_url").eq("id", user.id).maybeSingle();
      setProfile(data ?? { id: user.id, email: user.email ?? null, full_name: user.user_metadata?.full_name ?? null, avatar_url: null });
      setLoading(false);
    })();
  }, [user.id]);
  return { profile, setProfile, loading };
}

function useOrders(user: User) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      setLoading(true);
      const email = user.email ?? "";
      const { data } = await supabase.from("orders")
        .select("id,order_number,status,payment_status,total,subtotal,tax,shipping_fee,created_at,shipping_address,billing_address")
        .eq("customer_email", email)
        .order("created_at", { ascending: false });
      setOrders((data as Order[]) ?? []);
      setLoading(false);
    })();
  }, [user.id, user.email]);
  return { orders, loading };
}

/* ---------------- Tabs ---------------- */
function Overview({ user, onJump }: { user: User; onJump: (t: string) => void }) {
  const { orders } = useOrders(user);
  const wishlist = useWishlist();
  const cart = useCart();
  const stats = [
    { label: "Orders", value: orders.length, action: () => onJump("orders") },
    { label: "In wishlist", value: wishlist.count, action: () => onJump("wishlist") },
    { label: "In cart", value: cart.count, action: () => onJump("overview") },
  ];
  const recent = orders.slice(0, 3);
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map(s => (
          <button key={s.label} onClick={s.action} className="text-left">
            <Card className="hover:border-primary/40 transition-colors">
              <CardContent className="p-5">
                <div className="text-3xl font-light">{s.value}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{s.label}</div>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Recent orders</CardTitle><CardDescription>Your latest activity</CardDescription></CardHeader>
        <CardContent>
          {recent.length === 0 ? (
            <div className="text-sm text-muted-foreground py-6 text-center">
              No orders yet. <Link to="/shop" className="text-primary story-link">Start shopping</Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {recent.map(o => <OrderRow key={o.id} order={o} />)}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileTab({ user }: { user: User }) {
  const { profile, setProfile, loading } = useProfile(user);
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name ?? "");
      setAvatarUrl(profile.avatar_url ?? "");
    }
    setPhone(user.user_metadata?.phone ?? user.phone ?? "");
  }, [profile, user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error: pErr } = await supabase.from("profiles").upsert({
      id: user.id, email: user.email, full_name: fullName, avatar_url: avatarUrl || null,
    });
    const { error: uErr } = await supabase.auth.updateUser({ data: { full_name: fullName, avatar_url: avatarUrl, phone } });
    setBusy(false);
    if (pErr || uErr) return toast.error((pErr || uErr)!.message);
    setProfile(p => p ? { ...p, full_name: fullName, avatar_url: avatarUrl || null } : p);
    toast.success("Profile updated");
  };

  if (loading) return <CardSkeleton />;

  return (
    <Card>
      <CardHeader><CardTitle>Edit profile</CardTitle><CardDescription>Update your personal information</CardDescription></CardHeader>
      <CardContent>
        <form onSubmit={save} className="space-y-5 max-w-xl">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16"><AvatarImage src={avatarUrl} /><AvatarFallback>{(fullName||"?").slice(0,1).toUpperCase()}</AvatarFallback></Avatar>
            <div className="flex-1"><Label htmlFor="avatar">Avatar URL</Label><Input id="avatar" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)} placeholder="https://…" /></div>
          </div>
          <div><Label htmlFor="name">Full name</Label><Input id="name" value={fullName} onChange={e => setFullName(e.target.value)} /></div>
          <div><Label htmlFor="email">Email</Label><Input id="email" value={user.email ?? ""} disabled /></div>
          <div><Label htmlFor="phone">Phone</Label><Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 …" /></div>
          <Button type="submit" disabled={busy}>{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save changes</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function OrdersTab({ user }: { user: User }) {
  const { orders, loading } = useOrders(user);
  if (loading) return <CardSkeleton />;
  return (
    <Card>
      <CardHeader><CardTitle>Order history</CardTitle><CardDescription>{orders.length} order{orders.length === 1 ? "" : "s"}</CardDescription></CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="text-sm text-muted-foreground py-6 text-center">
            You haven't placed an order yet. <Link to="/shop" className="text-primary story-link">Browse the catalogue</Link>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {orders.map(o => <OrderRow key={o.id} order={o} />)}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function TrackTab() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  const find = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError(null); setResult(null);
    const { data, error } = await supabase.from("orders")
      .select("id,order_number,status,payment_status,total,subtotal,tax,shipping_fee,created_at,shipping_address,billing_address")
      .eq("order_number", query.trim()).maybeSingle();
    setBusy(false);
    if (error) return setError(error.message);
    if (!data) return setError("No order found with that number.");
    setResult(data as Order);
  };

  return (
    <Card>
      <CardHeader><CardTitle>Track an order</CardTitle><CardDescription>Enter your order number to view live status</CardDescription></CardHeader>
      <CardContent>
        <form onSubmit={find} className="flex gap-2 max-w-md">
          <Input value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. ORD-1042" required />
          <Button type="submit" disabled={busy}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Track"}</Button>
        </form>
        {error && <p className="text-sm text-destructive mt-4">{error}</p>}
        {result && (
          <div className="mt-6 space-y-4">
            <OrderRow order={result} />
            <Timeline status={result.status} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function AddressTab({ user }: { user: User }) {
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [addr, setAddr] = useState({ line1: "", line2: "", city: "", state: "", postal_code: "", country: "" });

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from("customers").select("address").eq("user_id", user.id).maybeSingle();
      if (data?.address && typeof data.address === "object") setAddr({ line1: "", line2: "", city: "", state: "", postal_code: "", country: "", ...(data.address as any) });
      setLoading(false);
    })();
  }, [user.id]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from("customers").upsert({
      user_id: user.id, email: user.email!, full_name: user.user_metadata?.full_name ?? null, address: addr,
    }, { onConflict: "user_id" });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Address saved");
  };

  if (loading) return <CardSkeleton />;

  return (
    <Card>
      <CardHeader><CardTitle>Default address</CardTitle><CardDescription>Used at checkout and for delivery updates</CardDescription></CardHeader>
      <CardContent>
        <form onSubmit={save} className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          <div className="sm:col-span-2"><Label>Address line 1</Label><Input value={addr.line1} onChange={e => setAddr({ ...addr, line1: e.target.value })} required /></div>
          <div className="sm:col-span-2"><Label>Address line 2</Label><Input value={addr.line2} onChange={e => setAddr({ ...addr, line2: e.target.value })} /></div>
          <div><Label>City</Label><Input value={addr.city} onChange={e => setAddr({ ...addr, city: e.target.value })} required /></div>
          <div><Label>State</Label><Input value={addr.state} onChange={e => setAddr({ ...addr, state: e.target.value })} /></div>
          <div><Label>Postal code</Label><Input value={addr.postal_code} onChange={e => setAddr({ ...addr, postal_code: e.target.value })} required /></div>
          <div><Label>Country</Label><Input value={addr.country} onChange={e => setAddr({ ...addr, country: e.target.value })} required /></div>
          <div className="sm:col-span-2"><Button type="submit" disabled={busy}>{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save address</Button></div>
        </form>
      </CardContent>
    </Card>
  );
}

function WishlistTab() {
  const { items, remove, clear } = useWishlist();
  const cart = useCart();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div><CardTitle>Your wishlist</CardTitle><CardDescription>{items.length} saved piece{items.length === 1 ? "" : "s"}</CardDescription></div>
        {items.length > 0 && <Button variant="ghost" size="sm" onClick={clear}>Clear all</Button>}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="text-sm text-muted-foreground py-6 text-center">
            Nothing saved yet. <Link to="/shop" className="text-primary story-link">Find something you love</Link>
          </div>
        ) : (
          <ul className="grid sm:grid-cols-2 gap-4">
            {items.map(i => (
              <li key={i.slug} className="flex gap-4 border border-border p-3">
                <Link to="/product/$slug" params={{ slug: i.slug }} className="shrink-0">
                  <img src={i.image} alt={i.name} className="h-24 w-24 object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to="/product/$slug" params={{ slug: i.slug }} className="text-sm font-medium line-clamp-2 hover:text-primary">{i.name}</Link>
                  <div className="text-xs text-muted-foreground mt-1">{i.sku}</div>
                  <div className="text-sm mt-2">{fmtMoney(i.salePrice ?? i.price, i.currency)}</div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline" onClick={() => { cart.add({ slug: i.slug, name: i.name, sku: i.sku, image: i.image, currency: i.currency, price: i.price, salePrice: i.salePrice ?? undefined } as any); toast.success("Added to cart"); }}>
                      <ShoppingCart className="h-3.5 w-3.5 mr-1" /> Add to cart
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => remove(i.slug)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function PasswordTab() {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.length < 6) return toast.error("Password must be at least 6 characters");
    if (pw !== pw2) return toast.error("Passwords do not match");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) return toast.error(error.message);
    setPw(""); setPw2("");
    toast.success("Password updated");
  };
  return (
    <Card>
      <CardHeader><CardTitle>Change password</CardTitle><CardDescription>Choose a strong, unique password</CardDescription></CardHeader>
      <CardContent>
        <form onSubmit={save} className="space-y-4 max-w-md">
          <div><Label>New password</Label><Input type="password" value={pw} onChange={e => setPw(e.target.value)} required minLength={6} /></div>
          <div><Label>Confirm new password</Label><Input type="password" value={pw2} onChange={e => setPw2(e.target.value)} required minLength={6} /></div>
          <Button type="submit" disabled={busy}>{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Update password</Button>
        </form>
      </CardContent>
    </Card>
  );
}

/* ---------------- Bits ---------------- */
function statusTone(s: string): { variant: "default" | "secondary" | "outline" | "destructive"; label: string } {
  const v = s?.toLowerCase() ?? "";
  if (v.includes("deliver")) return { variant: "default", label: s };
  if (v.includes("ship")) return { variant: "secondary", label: s };
  if (v.includes("cancel") || v.includes("refund")) return { variant: "destructive", label: s };
  return { variant: "outline", label: s || "pending" };
}

function OrderRow({ order }: { order: Order }) {
  const tone = statusTone(order.status);
  const date = new Date(order.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  return (
    <li className="py-4 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-medium">#{order.order_number}</div>
        <div className="text-xs text-muted-foreground">{date} · {order.payment_status ?? "—"}</div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <Badge variant={tone.variant} className="capitalize">{tone.label}</Badge>
        <div className="text-sm font-medium tabular-nums">{fmtMoney(order.total, "₹")}</div>
      </div>
    </li>
  );
}

function Timeline({ status }: { status: string }) {
  const steps = ["pending", "processing", "shipped", "delivered"];
  const i = Math.max(0, steps.findIndex(s => status?.toLowerCase().includes(s)));
  return (
    <ol className="grid grid-cols-4 gap-2">
      {steps.map((s, idx) => {
        const done = idx <= i;
        const Icon = idx === 0 ? Clock : idx === 1 ? Package : idx === 2 ? Truck : CheckCircle2;
        return (
          <li key={s} className={`text-center p-3 border ${done ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>
            <Icon className="h-4 w-4 mx-auto mb-1" />
            <div className="text-xs capitalize">{s}</div>
          </li>
        );
      })}
    </ol>
  );
}

function CardSkeleton() {
  return <Card><CardContent className="p-10 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></CardContent></Card>;
}