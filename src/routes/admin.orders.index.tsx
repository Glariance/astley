import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/admin/PageHeader";
import { Search, Download, Loader2 } from "lucide-react";
import { useState } from "react";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  confirmed: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  processing: "bg-purple-500/15 text-purple-700 dark:text-purple-300",
  shipped: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  delivered: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  cancelled: "bg-red-500/15 text-red-700 dark:text-red-300",
  refunded: "bg-gray-500/15 text-gray-700 dark:text-gray-300",
};

export const Route = createFileRoute("/admin/orders/")({
  component: OrdersList,
});

function OrdersList() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      return data ?? [];
    },
  });

  const filtered = (data ?? []).filter((o) => {
    if (status !== "all" && o.status !== status) return false;
    if (!q) return true;
    return (
      o.order_number?.toLowerCase().includes(q.toLowerCase()) ||
      o.customer_email?.toLowerCase().includes(q.toLowerCase()) ||
      o.customer_name?.toLowerCase().includes(q.toLowerCase())
    );
  });

  const exportCsv = () => {
    const rows = [["Order #", "Customer", "Email", "Total", "Status", "Date"]];
    filtered.forEach((o) => rows.push([
      o.order_number, o.customer_name ?? "", o.customer_email ?? "",
      String(o.total), o.status, new Date(o.created_at).toISOString(),
    ]));
    const csv = rows.map((r) => r.map((c) => `"${(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "orders.csv";
    a.click();
  };

  return (
    <div>
      <PageHeader
        title="Orders"
        description="Track and fulfil customer orders."
        action={<Button variant="outline" onClick={exportCsv} className="gap-2"><Download className="w-4 h-4" /> Export CSV</Button>}
      />

      <Card className="p-4 mb-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search order #, customer, email" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {Object.keys(STATUS_COLORS).map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </Card>

      <Card>
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">No orders found.</div>
        ) : (
          <Table>
            <TableHeader><TableRow>
              <TableHead>Order #</TableHead><TableHead>Customer</TableHead>
              <TableHead>Total</TableHead><TableHead>Status</TableHead>
              <TableHead>Payment</TableHead><TableHead>Date</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {filtered.map((o) => (
                <TableRow key={o.id} className="cursor-pointer" onClick={() => navigate({ to: "/admin/orders/$id", params: { id: o.id } })}>
                  <TableCell className="font-medium">{o.order_number}</TableCell>
                  <TableCell>
                    <div className="text-foreground">{o.customer_name ?? "Guest"}</div>
                    <div className="text-xs text-muted-foreground">{o.customer_email}</div>
                  </TableCell>
                  <TableCell>£{Number(o.total).toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${STATUS_COLORS[o.status] ?? ""}`}>{o.status}</span>
                  </TableCell>
                  <TableCell><Badge variant="outline">{o.payment_status ?? "—"}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}