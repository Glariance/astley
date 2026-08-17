import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/admin/PageHeader";
import { Loader2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/cms/")({
  component: CMSList,
});

function CMSList() {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ["admin-cms"],
    queryFn: async () => {
      const { data } = await supabase.from("cms_pages").select("*").order("slug");
      return data ?? [];
    },
  });
  return (
    <div>
      <PageHeader title="Website Content (CMS)" description="Manage Home, About, Services, Portfolio, Contact, and more." />
      <Card>
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
        ) : (
          <Table>
            <TableHeader><TableRow>
              <TableHead>Page</TableHead><TableHead>Slug</TableHead><TableHead>Status</TableHead>
              <TableHead>Updated</TableHead><TableHead className="text-right">Edit</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {(data ?? []).map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell className="text-muted-foreground">/{p.slug}</TableCell>
                  <TableCell><Badge variant={p.is_published ? "default" : "outline"}>{p.is_published ? "Published" : "Draft"}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{new Date(p.updated_at).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <Button size="icon" variant="ghost" onClick={() => navigate({ to: "/admin/cms/$slug", params: { slug: p.slug } })}>
                      <Pencil className="w-4 h-4" />
                    </Button>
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