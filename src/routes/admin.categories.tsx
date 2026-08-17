import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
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
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/categories")({
  component: CategoriesPage,
});

interface CategoryDraft {
  id?: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  banner_url: string;
  meta_title: string;
  meta_description: string;
  is_active: boolean;
  sort_order: number;
}
const emptyCat: CategoryDraft = {
  name: "", slug: "", description: "", image_url: "", banner_url: "",
  meta_title: "", meta_description: "", is_active: true, sort_order: 0,
};

function CategoriesPage() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<CategoryDraft>(emptyCat);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data } = await supabase.from("categories").select("*").order("sort_order").order("name");
      return data ?? [];
    },
  });

  const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const save = async () => {
    if (!draft.name) return toast.error("Name is required");
    const payload = { ...draft, slug: draft.slug || slugify(draft.name) };
    const { error } = draft.id
      ? await supabase.from("categories").update(payload as never).eq("id", draft.id)
      : await supabase.from("categories").insert(payload as never);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
    setOpen(false);
    setDraft(emptyCat);
  };

  const del = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
  };

  const edit = (row: (typeof data extends (infer T)[] | undefined ? T : never)) => {
    setDraft({
      id: row.id, name: row.name, slug: row.slug,
      description: row.description ?? "", image_url: row.image_url ?? "", banner_url: row.banner_url ?? "",
      meta_title: row.meta_title ?? "", meta_description: row.meta_description ?? "",
      is_active: row.is_active, sort_order: row.sort_order,
    });
    setOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Organise your products into browsable collections."
        action={
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setDraft(emptyCat); }}>
            <DialogTrigger asChild>
              <Button className="gap-2"><Plus className="w-4 h-4" /> New category</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle>{draft.id ? "Edit" : "New"} category</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <F label="Name"><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></F>
                  <F label="Slug"><Input value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} placeholder="auto" /></F>
                </div>
                <F label="Description"><Textarea value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></F>
                <div className="grid grid-cols-2 gap-4">
                  <F label="Image URL"><Input value={draft.image_url} onChange={(e) => setDraft({ ...draft, image_url: e.target.value })} /></F>
                  <F label="Banner URL"><Input value={draft.banner_url} onChange={(e) => setDraft({ ...draft, banner_url: e.target.value })} /></F>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <F label="Meta Title"><Input value={draft.meta_title} onChange={(e) => setDraft({ ...draft, meta_title: e.target.value })} /></F>
                  <F label="Sort order"><Input type="number" value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })} /></F>
                </div>
                <F label="Meta Description"><Textarea value={draft.meta_description} onChange={(e) => setDraft({ ...draft, meta_description: e.target.value })} /></F>
                <div className="flex items-center justify-between">
                  <Label>Active</Label>
                  <Switch checked={draft.is_active} onCheckedChange={(v) => setDraft({ ...draft, is_active: v })} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={save}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card>
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
        ) : !data || data.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">No categories yet.</div>
        ) : (
          <Table>
            <TableHeader><TableRow>
              <TableHead>Image</TableHead><TableHead>Name</TableHead><TableHead>Slug</TableHead>
              <TableHead>Order</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {data.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>
                    {c.image_url
                      ? <img src={c.image_url} alt="" className="w-12 h-12 rounded object-cover bg-muted" />
                      : <div className="w-12 h-12 rounded bg-muted" />}
                  </TableCell>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell className="text-muted-foreground">{c.slug}</TableCell>
                  <TableCell>{c.sort_order}</TableCell>
                  <TableCell><Badge variant={c.is_active ? "default" : "outline"}>{c.is_active ? "Active" : "Hidden"}</Badge></TableCell>
                  <TableCell className="text-right">
                    <Button size="icon" variant="ghost" onClick={() => edit(c)}><Pencil className="w-4 h-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => del(c.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}