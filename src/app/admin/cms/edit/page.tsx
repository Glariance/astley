"use client";

import { useSearchParams } from "next/navigation";
import AdminCmsEditPage from "@/views/admin/cms/AdminCmsEditPage";

export default function Page() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  if (!slug) {
    return <p className="p-8 text-muted-foreground">Missing page slug.</p>;
  }
  return <AdminCmsEditPage slug={slug} />;
}
