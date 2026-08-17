import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "@/lib/catalog";
import { imgSrc } from "@/lib/img";

export type WishItem = {
  slug: string;
  name: string;
  sku: string;
  image: string;
  currency: string;
  price: number;
  salePrice?: number | null;
  addedAt: number;
};

type WishCtx = {
  items: WishItem[];
  count: number;
  has: (slug: string) => boolean;
  toggle: (p: Product) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "astley_wishlist_v1";
const Ctx = createContext<WishCtx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const has = (slug: string) => items.some(i => i.slug === slug);
  const remove = (slug: string) => setItems(prev => prev.filter(i => i.slug !== slug));
  const toggle = (p: Product) => {
    setItems(prev => prev.some(i => i.slug === p.slug)
      ? prev.filter(i => i.slug !== p.slug)
      : [...prev, {
          slug: p.slug, name: p.name, sku: p.sku, image: imgSrc(p.image),
          currency: p.currency, price: p.price, salePrice: p.salePrice ?? null,
          addedAt: Date.now(),
        }]);
  };
  const clear = () => setItems([]);

  return <Ctx.Provider value={{ items, count: items.length, has, toggle, remove, clear }}>{children}</Ctx.Provider>;
}

export function useWishlist() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}