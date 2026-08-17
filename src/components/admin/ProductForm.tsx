"use client";
import { imgSrc } from "@/lib/img";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Save, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export interface ProductDraft {
  name: string;
  slug: string;
  sku: string;
  category_id: string | null;
  brand: string;
  description: string;
  short_description: string;
  material: string;
  price: number;
  discount_price: number | null;
  cost_price: number | null;
  stock_quantity: number;
  images: string[];
  tags: string[];
  is_active: boolean;
  is_featured: boolean;
  is_best_seller: boolean;
  is_new_arrival: boolean;
  is_trending: boolean;
  is_recommended: boolean;
  meta_title: string;
  meta_description: string;
  dimensions: { width?: string; depth?: string; height?: string; seat_height?: string; weight?: string };
}

const empty: ProductDraft = {
  name: "", slug: "", sku: "", category_id: null, brand: "", description: "", short_description: "",
  material: "", price: 0, discount_price: null, cost_price: null, stock_quantity: 0,
  images: [], tags: [], is_active: true, is_featured: false, is_best_seller: false,
  is_new_arrival: false, is_trending: false, is_recommended: false,
  meta_title: "", meta_description: "", dimensions: {},
};

export function ProductForm({ id }: { id?: string }) {
  const router = useRouter();
  const [draft, setDraft] = useState<ProductDraft>(empty);
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [newImage, setNewImage] = useState("");
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    supabase.from("categories").select("id,name").order("name").then(({ data }) => setCategories(data ?? []));
    if (id) {
      supabase.from("products").select("*").eq("id", id).single().then(({ data, error }) => {
        if (error) toast.error(error.message);
        if (data) {
          setDraft({
            ...empty,
            ...(data as object),
            name: data.name ?? "",
            slug: data.slug ?? "",
            sku: data.sku ?? "",
            brand: data.brand ?? "",
            description: data.description ?? "",
            short_description: data.short_description ?? "",
            material: data.material ?? "",
            meta_title: data.meta_title ?? "",
            meta_description: data.meta_description ?? "",
            images: Array.isArray(data.images) ? (data.images as string[]) : [],
            tags: Array.isArray(data.tags) ? data.tags : [],
            dimensions: (data.dimensions as ProductDraft["dimensions"]) ?? {},
          });
        }
        setLoading(false);
      });
    }
  }, [id]);

  const set = <K extends keyof ProductDraft>(k: K, v: ProductDraft[K]) =>
    setDraft((d) => ({ ...d, [k]: v }));

  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const save = async () => {
    if (!draft.name) return toast.error("Name is required");
    setSaving(true);
    const payload = {
      ...draft,
      slug: draft.slug || slugify(draft.name),
      sku: draft.sku || null,
      category_id: draft.category_id || null,
      discount_price: draft.discount_price || null,
      cost_price: draft.cost_price || null,
    };
    const { error } = id
      ? await supabase.from("products").update(payload as never).eq("id", id)
      : await supabase.from("products").insert(payload as never);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    router.push("/admin/products");
  };

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg text-foreground">Basic information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Product Name" required>
              <Input value={draft.name} onChange={(e) => set("name", e.target.value)} />
            </Field>
            <Field label="Slug"><Input value={draft.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto from name" /></Field>
            <Field label="SKU"><Input value={draft.sku} onChange={(e) => set("sku", e.target.value)} /></Field>
            <Field label="Brand"><Input value={draft.brand} onChange={(e) => set("brand", e.target.value)} /></Field>
            <Field label="Category">
              <Select value={draft.category_id ?? ""} onValueChange={(v) => set("category_id", v || null)}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Material"><Input value={draft.material} onChange={(e) => set("material", e.target.value)} /></Field>
          </div>
          <Field label="Short Description">
            <Textarea rows={2} value={draft.short_description} onChange={(e) => set("short_description", e.target.value)} />
          </Field>
          <Field label="Description">
            <Textarea rows={6} value={draft.description} onChange={(e) => set("description", e.target.value)} />
          </Field>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg text-foreground">Pricing & inventory</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Field label="Price (£)"><Input type="number" value={draft.price} onChange={(e) => set("price", Number(e.target.value))} /></Field>
            <Field label="Discount Price"><Input type="number" value={draft.discount_price ?? ""} onChange={(e) => set("discount_price", e.target.value ? Number(e.target.value) : null)} /></Field>
            <Field label="Cost Price"><Input type="number" value={draft.cost_price ?? ""} onChange={(e) => set("cost_price", e.target.value ? Number(e.target.value) : null)} /></Field>
            <Field label="Stock"><Input type="number" value={draft.stock_quantity} onChange={(e) => set("stock_quantity", Number(e.target.value))} /></Field>
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg text-foreground">Dimensions</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {(["width", "depth", "height", "seat_height", "weight"] as const).map((k) => (
              <Field key={k} label={k.replace("_", " ")}>
                <Input value={draft.dimensions[k] ?? ""} onChange={(e) => set("dimensions", { ...draft.dimensions, [k]: e.target.value })} />
              </Field>
            ))}
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg text-foreground">Media</h3>
          <div className="flex gap-2">
            <Input placeholder="Image URL" value={newImage} onChange={(e) => setNewImage(e.target.value)} />
            <Button type="button" variant="outline" onClick={() => { if (newImage) { set("images", [...draft.images, newImage]); setNewImage(""); } }}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          {draft.images.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {draft.images.map((u, i) => (
                <div key={i} className="relative group">
                  <img src={imgSrc(u)} alt="" className="w-full aspect-square object-cover rounded bg-muted" />
                  <button type="button" onClick={() => set("images", draft.images.filter((_, j) => j !== i))}
                    className="absolute top-1 right-1 bg-black/60 text-white rounded p-1 opacity-0 group-hover:opacity-100">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg text-foreground">Tags</h3>
          <div className="flex gap-2">
            <Input placeholder="Add tag" value={newTag} onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (newTag) { set("tags", [...draft.tags, newTag]); setNewTag(""); } } }} />
            <Button type="button" variant="outline" onClick={() => { if (newTag) { set("tags", [...draft.tags, newTag]); setNewTag(""); } }}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {draft.tags.map((t, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-muted text-xs flex items-center gap-1">
                {t}
                <button type="button" onClick={() => set("tags", draft.tags.filter((_, j) => j !== i))}>×</button>
              </span>
            ))}
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-lg text-foreground">SEO</h3>
          <Field label="Meta Title"><Input value={draft.meta_title} onChange={(e) => set("meta_title", e.target.value)} /></Field>
          <Field label="Meta Description"><Textarea rows={2} value={draft.meta_description} onChange={(e) => set("meta_description", e.target.value)} /></Field>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="p-5 space-y-3">
          <h3 className="font-display text-lg text-foreground">Visibility</h3>
          <Toggle label="Active" v={draft.is_active} on={(v) => set("is_active", v)} />
          <Toggle label="Featured" v={draft.is_featured} on={(v) => set("is_featured", v)} />
          <Toggle label="Best Seller" v={draft.is_best_seller} on={(v) => set("is_best_seller", v)} />
          <Toggle label="New Arrival" v={draft.is_new_arrival} on={(v) => set("is_new_arrival", v)} />
          <Toggle label="Trending" v={draft.is_trending} on={(v) => set("is_trending", v)} />
          <Toggle label="Recommended" v={draft.is_recommended} on={(v) => set("is_recommended", v)} />
        </Card>

        <Card className="p-5 space-y-3 sticky top-20">
          <Button onClick={save} disabled={saving} className="w-full gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save product
          </Button>
          <Button variant="outline" onClick={() => router.push("/admin/products")} className="w-full">
            Cancel
          </Button>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div className="space-y-1.5">
      <Label className="capitalize">{label}{required && <span className="text-destructive ml-0.5">*</span>}</Label>
      {children}
    </div>
  );
}

function Toggle({ label, v, on }: { label: string; v: boolean; on: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-foreground">{label}</span>
      <Switch checked={v} onCheckedChange={on} />
    </div>
  );
}