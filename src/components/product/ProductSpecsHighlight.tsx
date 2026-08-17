import type { Product } from "@/lib/catalog";
import { formatDimensions } from "@/lib/catalog";
import { Ruler, Layers, Sparkles, Truck } from "lucide-react";

export function ProductSpecsHighlight({ product }: { product: Product }) {
  const items = [
    {
      icon: Ruler,
      label: "Dimensions",
      value: formatDimensions(product.dimensions),
      detail: [
        product.dimensions.seatHeightCm ? `Seat height ${product.dimensions.seatHeightCm} cm` : null,
        product.dimensions.weightKg ? `Weight ${product.dimensions.weightKg} kg` : null,
      ]
        .filter(Boolean)
        .join(" · "),
    },
    {
      icon: Layers,
      label: "Materials",
      value: product.fabric ? `${product.material} · ${product.fabric}` : product.material,
      detail: `Available in ${product.colors.join(", ")}`,
    },
    {
      icon: Sparkles,
      label: "Care",
      value: "Care guide included",
      detail: product.careInstructions,
    },
    {
      icon: Truck,
      label: "Delivery",
      value: product.delivery,
      detail: `White-glove UK delivery · ${product.warranty}`,
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border rounded-sm overflow-hidden">
      {items.map(({ icon: Icon, label, value, detail }) => (
        <div key={label} className="bg-cream/50 p-5 flex gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
            <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
            <p className="mt-1.5 text-xs text-foreground/65 leading-relaxed line-clamp-3">{detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
