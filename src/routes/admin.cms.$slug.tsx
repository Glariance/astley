import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/admin/PageHeader";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/cms/$slug")({
  component: EditPage,
});

function EditPage() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [contentText, setContentText] = useState("{}");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [published, setPublished] = useState(true);

  useEffect(() => {
    supabase.from("cms_pages").select("*").eq("slug", slug).single().then(({ data }) => {
      if (data) {
        setTitle(data.title);
        setContentText(JSON.stringify(data.content ?? {}, null, 2));
        setMetaTitle(data.meta_title ?? "");
        setMetaDesc(data.meta_description ?? "");
        setPublished(data.is_published);
      }
      setLoading(false);
    });
  }, [slug]);

  const save = async () => {
    let content: unknown = {};
    try { content = JSON.parse(contentText); } catch { return toast.error("Content is not valid JSON"); }
    setSaving(true);
    const { error } = await supabase.from("cms_pages")
      .update({ title, content: content as never, meta_title: metaTitle, meta_description: metaDesc, is_published: published })
      .eq("slug", slug);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Saved");
  };

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>;

  return (
    <div>
      <Button variant="ghost" onClick={() => navigate({ to: "/admin/cms" })} className="mb-4 gap-2">
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>
      <PageHeader title={`Edit: ${title}`} description={`/${slug}`} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-5 space-y-4">
            <div className="space-y-1.5"><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1.5">
              <Label>Content (JSON)</Label>
              <Textarea value={contentText} onChange={(e) => setContentText(e.target.value)} rows={20} className="font-mono text-xs" />
              <p className="text-xs text-muted-foreground">Structured page content. Keys depend on which page (hero, sections, etc).</p>
            </div>
          </Card>
          <Card className="p-5 space-y-4">
            <h3 className="font-display text-lg">SEO</h3>
            <div className="space-y-1.5"><Label>Meta Title</Label><Input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Meta Description</Label><Textarea rows={2} value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} /></div>
          </Card>
        </div>
        <div className="space-y-4">
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <Label>Published</Label>
              <Switch checked={published} onCheckedChange={setPublished} />
            </div>
          </Card>
          <Card className="p-5">
            <Button onClick={save} disabled={saving} className="w-full gap-2">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}