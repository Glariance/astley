"use client";

import { useSearchParams } from "next/navigation";
import AdminProductEditPage from "@/views/admin/products/AdminProductEditPage";

export default function Page() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  if (!id) {
    return <p className="p-8 text-muted-foreground">Missing product id.</p>;
  }
  return <AdminProductEditPage id={id} />;
}
