"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminProductsNewPage() {
  return (
    <div>
      <PageHeader title="New Product" description="Add a product to your catalogue." />
      <ProductForm />
    </div>
  );
}
