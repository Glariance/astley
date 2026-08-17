"use client";

import { useSearchParams } from "next/navigation";
import AdminOrderDetailPage from "@/views/admin/orders/AdminOrderDetailPage";

export default function Page() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  if (!id) {
    return <p className="p-8 text-muted-foreground">Missing order id.</p>;
  }
  return <AdminOrderDetailPage id={id} />;
}
