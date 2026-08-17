"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  Clock,
  CheckCircle2,
  Package,
  PackageX,
  Users,
  MessageSquare,
  Eye,
  TrendingUp,
  ArrowUpRight,
  Inbox,
} from "lucide-react";
import { cn } from "@/lib/utils";

type StatCard = {
  label: string;
  value: string | number;
  icon: typeof DollarSign;
  trend?: string;
  featured?: boolean;
};

function StatCardView({ label, value, icon: Icon, trend, featured }: StatCard) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-border/60 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
        featured ? "p-6" : "p-4",
      )}
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-110"
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            {label}
          </div>
          <div className={cn("mt-2 font-semibold text-foreground", featured ? "text-3xl" : "text-xl")}>
            {value}
          </div>
          {trend && (
            <div className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="h-3.5 w-3.5" />
              {trend}
            </div>
          )}
        </div>
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
            featured ? "h-12 w-12" : "h-10 w-10",
          )}
        >
          <Icon className={featured ? "h-5 w-5" : "h-4 w-4"} />
        </div>
      </div>
    </Card>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "overflow-hidden border-border/60 bg-card/95 p-5 shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-foreground">{title}</h2>
          {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      {children}
    </Card>
  );
}

const tooltipStyle = {
  background: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: 12,
  boxShadow: "var(--shadow-soft)",
};

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [orders, products, customers, leads] = await Promise.all([
        supabase.from("orders").select("status,total,created_at"),
        supabase.from("products").select("stock_quantity"),
        supabase.from("customers").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id", { count: "exact", head: true }),
      ]);
      const o = orders.data ?? [];
      const totalRevenue = o.reduce((s, x) => s + Number(x.total ?? 0), 0);
      const pending = o.filter(
        (x) => x.status === "pending" || x.status === "confirmed" || x.status === "processing",
      ).length;
      const completed = o.filter((x) => x.status === "delivered").length;
      const products_total = products.data?.length ?? 0;
      const out_of_stock = (products.data ?? []).filter((p) => (p.stock_quantity ?? 0) <= 0).length;
      return {
        totalRevenue,
        totalOrders: o.length,
        pending,
        completed,
        products_total,
        out_of_stock,
        customers: customers.count ?? 0,
        leads: leads.count ?? 0,
      };
    },
  });

  const { data: monthly } = useQuery({
    queryKey: ["admin-monthly"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("total,created_at,status")
        .order("created_at", { ascending: false })
        .limit(500);
      const months: Record<string, { month: string; revenue: number; orders: number }> = {};
      for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const k = d.toLocaleString("en", { month: "short" });
        months[k] = { month: k, revenue: 0, orders: 0 };
      }
      (data ?? []).forEach((o) => {
        const d = new Date(o.created_at);
        const k = d.toLocaleString("en", { month: "short" });
        if (months[k]) {
          months[k].revenue += Number(o.total ?? 0);
          months[k].orders += 1;
        }
      });
      return Object.values(months);
    },
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["admin-recent-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("id,order_number,customer_name,total,status,created_at")
        .order("created_at", { ascending: false })
        .limit(6);
      return data ?? [];
    },
  });

  const traffic = [
    { day: "Mon", visitors: 1240 },
    { day: "Tue", visitors: 1580 },
    { day: "Wed", visitors: 1390 },
    { day: "Thu", visitors: 1820 },
    { day: "Fri", visitors: 2140 },
    { day: "Sat", visitors: 2580 },
    { day: "Sun", visitors: 2310 },
  ];
  const visitors = traffic.reduce((s, x) => s + x.visitors, 0);

  const featured: StatCard[] = [
    {
      label: "Total Revenue",
      value: `£${(stats?.totalRevenue ?? 0).toLocaleString()}`,
      icon: DollarSign,
      trend: "+12.4%",
      featured: true,
    },
    {
      label: "Total Orders",
      value: stats?.totalOrders ?? 0,
      icon: ShoppingCart,
      trend: "+8.2%",
      featured: true,
    },
    {
      label: "Total Customers",
      value: stats?.customers ?? 0,
      icon: Users,
      featured: true,
    },
    {
      label: "Total Leads",
      value: stats?.leads ?? 0,
      icon: MessageSquare,
      featured: true,
    },
  ];

  const secondary: StatCard[] = [
    { label: "Pending Orders", value: stats?.pending ?? 0, icon: Clock },
    { label: "Completed Orders", value: stats?.completed ?? 0, icon: CheckCircle2 },
    { label: "Total Products", value: stats?.products_total ?? 0, icon: Package },
    { label: "Out of Stock", value: stats?.out_of_stock ?? 0, icon: PackageX },
    {
      label: "Website Visitors",
      value: visitors.toLocaleString(),
      icon: Eye,
      trend: "+5.1%",
    },
  ];

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="space-y-8">
      <Card className="relative overflow-hidden border-primary/15 bg-gradient-to-br from-primary/12 via-card to-card p-6 shadow-sm md:p-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(92deg, transparent 0, transparent 8px, oklch(0.45 0.05 52 / 0.04) 8px, oklch(0.45 0.05 52 / 0.04) 9px)",
          }}
          aria-hidden
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-primary">{greeting}</p>
            <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
              Your atelier at a glance
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Track revenue, orders and enquiries across the Astley collection — all in one calm control
              centre.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              View orders
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/admin/products/new"
              className="btn-cta inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em]"
            >
              Add product
            </Link>
          </div>
        </div>
      </Card>

      <PageHeader
        eyebrow="Overview"
        title="Performance"
        description="Key metrics from your store, updated in real time."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {featured.map((c) => (
          <StatCardView key={c.label} {...c} />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {secondary.map((c) => (
          <StatCardView key={c.label} {...c} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ChartCard title="Monthly Revenue" subtitle="Last 6 months" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthly ?? []}>
              <defs>
                <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-primary)"
                fill="url(#adminRev)"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Traffic Analytics" subtitle="Last 7 days">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={traffic}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="visitors"
                stroke="var(--color-primary)"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "var(--color-primary)", strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Order Trends" subtitle="Monthly order volume" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthly ?? []} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="orders" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Recent Orders" subtitle="Latest activity">
          <div className="space-y-2">
            {(recentOrders ?? []).length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-muted/30 px-4 py-10 text-center">
                <Inbox className="mb-3 h-8 w-8 text-muted-foreground/60" />
                <p className="text-sm font-medium text-foreground">No orders yet</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  New commissions will appear here as they arrive.
                </p>
              </div>
            )}
            {(recentOrders ?? []).map((o) => (
              <Link
                key={o.id}
                href={`/admin/orders/detail?id=${o.id}`}
                className="flex items-center justify-between rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-border/60 hover:bg-muted/40"
              >
                <div>
                  <div className="text-sm font-medium text-foreground">{o.order_number}</div>
                  <div className="text-xs text-muted-foreground">{o.customer_name ?? "Guest"}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-foreground">
                    £{Number(o.total).toLocaleString()}
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-primary">
                    {o.status}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
