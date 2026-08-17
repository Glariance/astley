import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "@/lib/catalog";
import { imgSrc } from "@/lib/img";

export type CartItem = {
  slug: string;
  name: string;
  sku: string;
  image: string;
  currency: string;
  price: number;
  color?: string;
  size?: string;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (p: Product, opts?: { color?: string; size?: string; qty?: number }) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "astley_cart_v1";
const Ctx = createContext<CartCtx | null>(null);

export const itemKey = (i: Pick<CartItem, "slug" | "color" | "size">) =>
  `${i.slug}::${i.color ?? ""}::${i.size ?? ""}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const add: CartCtx["add"] = (p, opts) => {
    const newItem: CartItem = {
      slug: p.slug, name: p.name, sku: p.sku, image: imgSrc(p.image),
      currency: p.currency, price: p.salePrice ?? p.price,
      color: opts?.color, size: opts?.size, qty: opts?.qty ?? 1,
    };
    const k = itemKey(newItem);
    setItems(prev => {
      const idx = prev.findIndex(i => itemKey(i) === k);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + newItem.qty };
        return next;
      }
      return [...prev, newItem];
    });
  };

  const remove = (key: string) => setItems(prev => prev.filter(i => itemKey(i) !== key));
  const setQty = (key: string, qty: number) =>
    setItems(prev => prev.map(i => itemKey(i) === key ? { ...i, qty: Math.max(1, qty) } : i));
  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return <Ctx.Provider value={{ items, count, subtotal, add, remove, setQty, clear }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}