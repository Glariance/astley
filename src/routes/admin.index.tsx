import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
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
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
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
      const pending = o.filter((x) => x.status === "pending" || x.status === "confirmed" || x.status === "processing").length;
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

  const cards = [
    { label: "Total Revenue", value: `£${(stats?.totalRevenue ?? 0).toLocaleString()}`, icon: DollarSign, trend: "+12.4%" },
    { label: "Total Orders", value: stats?.totalOrders ?? 0, icon: ShoppingCart, trend: "+8.2%" },
    { label: "Pending Orders", value: stats?.pending ?? 0, icon: Clock },
    { label: "Completed Orders", value: stats?.completed ?? 0, icon: CheckCircle2 },
    { label: "Total Products", value: stats?.products_total ?? 0, icon: Package },
    { label: "Out of Stock", value: stats?.out_of_stock ?? 0, icon: PackageX },
    { label: "Total Customers", value: stats?.customers ?? 0, icon: Users },
    { label: "Total Leads", value: stats?.leads ?? 0, icon: MessageSquare },
    { label: "Website Visitors", value: visitors.toLocaleString(), icon: Eye, trend: "+5.1%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of your store performance.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="mt-2 text-2xl font-semibold text-foreground">{c.value}</div>
                  {c.trend && (
                    <div className="mt-1 text-xs text-emerald-600 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {c.trend}
                    </div>
                  )}
                </div>
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg text-foreground">Monthly Revenue</h2>
              <p className="text-xs text-muted-foreground">Last 6 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthly ?? []}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" fill="url(#rev)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h2 className="font-display text-lg text-foreground mb-4">Traffic Analytics</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={traffic}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Line type="monotone" dataKey="visitors" stroke="var(--color-primary)" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <h2 className="font-display text-lg text-foreground mb-4">Order Trends</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthly ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Bar dataKey="orders" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h2 className="font-display text-lg text-foreground mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {(recentOrders ?? []).length === 0 && (
              <p className="text-sm text-muted-foreground">No orders yet.</p>
            )}
            {(recentOrders ?? []).map((o) => (
              <div key={o.id} className="flex items-center justify-between border-b border-border last:border-b-0 pb-2">
                <div>
                  <div className="text-sm font-medium text-foreground">{o.order_number}</div>
                  <div className="text-xs text-muted-foreground">{o.customer_name ?? "Guest"}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">£{Number(o.total).toLocaleString()}</div>
                  <div className="text-[10px] uppercase tracking-wider text-primary">{o.status}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}