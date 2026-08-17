import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/admin/PageHeader";
import { Loader2, Printer, ArrowLeft, Mail } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/orders/$id")({
  component: OrderDetail,
});

const STATUSES = ["pending","confirmed","processing","shipped","delivered","cancelled","refunded"] as const;

function OrderDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data: order, isLoading } = useQuery({
    queryKey: ["admin-order", id],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("*").eq("id", id).single();
      return data;
    },
  });
  const { data: items } = useQuery({
    queryKey: ["admin-order-items", id],
    queryFn: async () => {
      const { data } = await supabase.from("order_items").select("*").eq("order_id", id);
      return data ?? [];
    },
  });

  const setStatus = async (s: string) => {
    const { error } = await supabase.from("orders").update({ status: s as never }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Order marked ${s}`);
    qc.invalidateQueries({ queryKey: ["admin-order", id] });
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
  };

  if (isLoading || !order) return <div className="flex justify-center p-12"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>;

  return (
    <div>
      <Button variant="ghost" onClick={() => navigate({ to: "/admin/orders" })} className="mb-4 gap-2">
        <ArrowLeft className="w-4 h-4" /> Back to orders
      </Button>
      <PageHeader
        title={`Order ${order.order_number}`}
        description={`Placed ${new Date(order.created_at).toLocaleString()}`}
        action={
          <>
            <Button variant="outline" className="gap-2" onClick={() => window.print()}><Printer className="w-4 h-4" /> Print invoice</Button>
            <Button variant="outline" className="gap-2"><Mail className="w-4 h-4" /> Email customer</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-5">
            <h3 className="font-display text-lg mb-4">Items</h3>
            <div className="space-y-3">
              {(items ?? []).map((it) => (
                <div key={it.id} className="flex justify-between border-b border-border last:border-b-0 pb-3">
                  <div>
                    <div className="font-medium">{it.product_name}</div>
                    <div className="text-xs text-muted-foreground">SKU: {it.sku ?? "—"} • Qty {it.quantity}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">£{Number(it.total).toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">£{Number(it.unit_price)} each</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-4 pt-4 space-y-1 text-sm">
              <Row k="Subtotal" v={`£${Number(order.subtotal).toLocaleString()}`} />
              <Row k="Shipping" v={`£${Number(order.shipping_fee).toLocaleString()}`} />
              <Row k="Tax" v={`£${Number(order.tax).toLocaleString()}`} />
              <div className="border-t border-border mt-2 pt-2">
                <Row k="Total" v={`£${Number(order.total).toLocaleString()}`} bold />
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-display text-lg mb-3">Status</h3>
            <Select value={order.status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </Card>
          <Card className="p-5">
            <h3 className="font-display text-lg mb-3">Customer</h3>
            <div className="text-sm text-foreground">{order.customer_name}</div>
            <div className="text-xs text-muted-foreground">{order.customer_email}</div>
          </Card>
          <Card className="p-5">
            <h3 className="font-display text-lg mb-3">Shipping Address</h3>
            <pre className="text-xs whitespace-pre-wrap text-muted-foreground">
              {JSON.stringify(order.shipping_address ?? {}, null, 2)}
            </pre>
          </Card>
          <Card className="p-5">
            <h3 className="font-display text-lg mb-3">Billing Address</h3>
            <pre className="text-xs whitespace-pre-wrap text-muted-foreground">
              {JSON.stringify(order.billing_address ?? {}, null, 2)}
            </pre>
          </Card>
          <Card className="p-5">
            <h3 className="font-display text-lg mb-3">Payment</h3>
            <div className="text-sm">Method: {order.payment_method ?? "—"}</div>
            <div className="text-sm">Status: {order.payment_status ?? "—"}</div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "font-semibold text-foreground text-base" : "text-muted-foreground"}`}>
      <span>{k}</span><span>{v}</span>
    </div>
  );
}