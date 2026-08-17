import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/admin/PageHeader";
import { Plus, Pencil, Trash2, Copy, Search, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products/")({
  component: ProductsList,
});

function ProductsList() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id,name,sku,price,stock_quantity,is_active,is_featured,images,category_id,created_at,categories(name)")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const filtered = (data ?? []).filter(
    (p) =>
      !q ||
      p.name?.toLowerCase().includes(q.toLowerCase()) ||
      p.sku?.toLowerCase().includes(q.toLowerCase()),
  );

  const del = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["admin-products"] });
  };

  const duplicate = async (id: string) => {
    const { data: src } = await supabase.from("products").select("*").eq("id", id).single();
    if (!src) return;
    const { id: _id, created_at: _c, updated_at: _u, slug, sku, ...rest } = src as Record<string, unknown> & {
      slug: string;
      sku?: string | null;
    };
    void _id; void _c; void _u;
    const newSlug = `${slug}-copy-${Math.random().toString(36).slice(2, 6)}`;
    const { error } = await supabase.from("products").insert({
      ...(rest as Record<string, unknown>),
      name: `${(rest as { name: string }).name} (copy)`,
      slug: newSlug,
      sku: sku ? `${sku}-COPY-${Math.random().toString(36).slice(2,4)}` : null,
    } as never);
    if (error) return toast.error(error.message);
    toast.success("Duplicated");
    qc.invalidateQueries({ queryKey: ["admin-products"] });
  };

  return (
    <div>
      <PageHeader
        title="Products"
        description="Manage your full product catalogue."
        action={
          <Button onClick={() => navigate({ to: "/admin/products/new" })} className="gap-2">
            <Plus className="w-4 h-4" /> Add product
          </Button>
        }
      />

      <Card className="p-4 mb-4">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or SKU"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>
      </Card>

      <Card>
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            No products yet. <Link to="/admin/products/new" className="text-primary underline">Add your first product</Link>.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => {
                const img = Array.isArray(p.images) && p.images.length > 0 ? (p.images[0] as string) : null;
                return (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {img ? (
                          <img src={img} alt="" className="w-10 h-10 rounded object-cover bg-muted" />
                        ) : (
                          <div className="w-10 h-10 rounded bg-muted" />
                        )}
                        <div>
                          <div className="font-medium text-foreground">{p.name}</div>
                          {p.is_featured && <Badge variant="secondary" className="mt-0.5 text-[10px]">Featured</Badge>}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{p.sku ?? "—"}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {(p as unknown as { categories?: { name: string } | null }).categories?.name ?? "—"}
                    </TableCell>
                    <TableCell>£{Number(p.price).toLocaleString()}</TableCell>
                    <TableCell>
                      <span className={p.stock_quantity <= 0 ? "text-destructive" : "text-foreground"}>
                        {p.stock_quantity}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={p.is_active ? "default" : "outline"}>
                        {p.is_active ? "Active" : "Hidden"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex gap-1">
                        <Button size="icon" variant="ghost" onClick={() => navigate({ to: "/admin/products/$id", params: { id: p.id } })}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => duplicate(p.id)}>
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => del(p.id)} className="text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}