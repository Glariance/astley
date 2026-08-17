"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminProductEditPage({ id }: { id: string }) {
  return (
    <div>
      <PageHeader title="Edit Product" />
      <ProductForm id={id} />
    </div>
  );
}
