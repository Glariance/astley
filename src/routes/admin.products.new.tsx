import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/admin/PageHeader";
import { ProductForm } from "@/components/admin/ProductForm";

export const Route = createFileRoute("/admin/products/new")({
  component: () => (
    <div>
      <PageHeader title="New Product" description="Add a product to your catalogue." />
      <ProductForm />
    </div>
  ),
});