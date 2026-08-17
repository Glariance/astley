"use client";

import Link from "next/link";
import { PRODUCTS, CATEGORIES } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { useEffect, useMemo, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";


const MATERIALS = Array.from(new Set(PRODUCTS.map(p => p.material))).sort();
const COLORS = Array.from(new Set(PRODUCTS.flatMap(p => p.colors))).sort();
const PRICE_MIN = Math.floor(Math.min(...PRODUCTS.map(p => p.salePrice ?? p.price)) / 100) * 100;
const PRICE_MAX = Math.ceil(Math.max(...PRODUCTS.map(p => p.salePrice ?? p.price)) / 100) * 100;
const PAGE_SIZE = 6;

export default function ShopPage() {
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");
  const [query, setQuery] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_MIN, PRICE_MAX]);
  const [materials, setMaterials] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [onSale, setOnSale] = useState(false);
  const [bestSeller, setBestSeller] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const toggle = (arr: string[], set: (v: string[]) => void, val: string) =>
    set(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);

  const reset = () => {
    setCat("all"); setQuery(""); setPriceRange([PRICE_MIN, PRICE_MAX]);
    setMaterials([]); setColors([]); setOnSale(false); setBestSeller(false); setNewArrival(false);
  };

  const products = useMemo(() => {
    let list = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );
    list = list.filter(p => {
      const price = p.salePrice ?? p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });
    if (materials.length) list = list.filter(p => materials.includes(p.material));
    if (colors.length) list = list.filter(p => p.colors.some(c => colors.includes(c)));
    if (onSale) list = list.filter(p => p.salePrice !== undefined);
    if (bestSeller) list = list.filter(p => p.bestSeller);
    if (newArrival) list = list.filter(p => p.newArrival);
    if (sort === "low") list = [...list].sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    if (sort === "high") list = [...list].sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    return list;
  }, [cat, sort, query, priceRange, materials, colors, onSale, bestSeller, newArrival]);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  useEffect(() => { setPage(1); }, [cat, sort, query, priceRange, materials, colors, onSale, bestSeller, newArrival]);
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [page, totalPages]);
  const paged = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goTo = (p: number) => {
    const next = Math.min(Math.max(1, p), totalPages);
    setPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pageNumbers = useMemo(() => {
    const pages: (number | "…")[] = [];
    const add = (n: number) => { if (!pages.includes(n)) pages.push(n); };
    add(1);
    for (let i = page - 1; i <= page + 1; i++) if (i > 1 && i < totalPages) add(i);
    if (totalPages > 1) add(totalPages);
    const out: (number | "…")[] = [];
    let prev = 0;
    for (const n of pages) {
      if (typeof n === "number" && prev && n - prev > 1) out.push("…");
      out.push(n);
      if (typeof n === "number") prev = n;
    }
    return out;
  }, [page, totalPages]);

  const activeChips: { label: string; clear: () => void }[] = [
    ...(query ? [{ label: `"${query}"`, clear: () => setQuery("") }] : []),
    ...(cat !== "all" ? [{ label: CATEGORIES.find(c => c.slug === cat)?.name ?? cat, clear: () => setCat("all") }] : []),
    ...((priceRange[0] !== PRICE_MIN || priceRange[1] !== PRICE_MAX)
      ? [{ label: `£${priceRange[0].toLocaleString()}–£${priceRange[1].toLocaleString()}`, clear: () => setPriceRange([PRICE_MIN, PRICE_MAX]) }] : []),
    ...materials.map(m => ({ label: m, clear: () => setMaterials(materials.filter(x => x !== m)) })),
    ...colors.map(c => ({ label: c, clear: () => setColors(colors.filter(x => x !== c)) })),
    ...(onSale ? [{ label: "On Sale", clear: () => setOnSale(false) }] : []),
    ...(bestSeller ? [{ label: "Best Seller", clear: () => setBestSeller(false) }] : []),
    ...(newArrival ? [{ label: "New Arrival", clear: () => setNewArrival(false) }] : []),
  ];

  return (
    <>
      <PageHero eyebrow="The Collection" title="Shop Astley" sub="Hand-crafted furniture, made to order in our London atelier." />
      <div className="px-6 lg:px-12 py-16 max-w-screen-2xl mx-auto grid lg:grid-cols-[280px_1fr] gap-10">
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain pr-2">
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Search</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search pieces, materials…"
                className="pl-9"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Price range</h3>
            <Slider
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={50}
              value={priceRange}
              onValueChange={(v) => setPriceRange([v[0], v[1]] as [number, number])}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-3">
              <span>£{priceRange[0].toLocaleString()}</span>
              <span>£{priceRange[1].toLocaleString()}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setCat("all")} className={`text-left w-full ${cat === "all" ? "text-primary font-medium" : "text-foreground/75 hover:text-primary"}`}>All collections</button>
              </li>
              {CATEGORIES.map(c => (
                <li key={c.slug}>
                  <button onClick={() => setCat(c.slug)} className={`text-left w-full ${cat === c.slug ? "text-primary font-medium" : "text-foreground/75 hover:text-primary"}`}>{c.name}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Material</h3>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              {MATERIALS.map(m => (
                <li key={m} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`mat-${m}`}
                    checked={materials.includes(m)}
                    onCheckedChange={() => toggle(materials, setMaterials, m)}
                  />
                  <label htmlFor={`mat-${m}`} className="cursor-pointer flex-1">{m}</label>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Colour</h3>
            <div className="flex flex-wrap gap-2">
              {COLORS.map(c => {
                const active = colors.includes(c);
                return (
                  <button
                    key={c}
                    onClick={() => toggle(colors, setColors, c)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition ${active ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground/75 hover:border-primary hover:text-primary"}`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Availability</h3>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              <li className="flex items-center gap-2.5">
                <Checkbox id="f-sale" checked={onSale} onCheckedChange={(v) => setOnSale(!!v)} />
                <label htmlFor="f-sale" className="cursor-pointer">On sale</label>
              </li>
              <li className="flex items-center gap-2.5">
                <Checkbox id="f-best" checked={bestSeller} onCheckedChange={(v) => setBestSeller(!!v)} />
                <label htmlFor="f-best" className="cursor-pointer">Best sellers</label>
              </li>
              <li className="flex items-center gap-2.5">
                <Checkbox id="f-new" checked={newArrival} onCheckedChange={(v) => setNewArrival(!!v)} />
                <label htmlFor="f-new" className="cursor-pointer">New arrivals</label>
              </li>
            </ul>
          </div>

          <button
            onClick={reset}
            className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary border-t border-border pt-5 w-full text-left"
          >
            Clear all filters
          </button>
        </aside>
        <div>
          {activeChips.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {activeChips.map((chip, i) => (
                <Badge key={i} variant="secondary" className="gap-1.5 pl-3 pr-2 py-1">
                  {chip.label}
                  <button onClick={chip.clear} className="hover:text-primary" aria-label={`Remove ${chip.label}`}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
          <div ref={gridRef} className="flex items-center justify-between mb-8 border-b border-border pb-4">
            <p className="text-sm text-muted-foreground">
              {products.length === 0 ? "0 pieces" : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, products.length)} of ${products.length}`}
            </p>
            <label className="text-sm flex items-center gap-2">
              Sort
              <select value={sort} onChange={e => setSort(e.target.value as "featured" | "low" | "high")} className="bg-transparent border-b border-border py-1 outline-none">
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
          {products.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border">
              <p className="text-muted-foreground mb-4">No pieces match your filters.</p>
              <button onClick={reset} className="text-primary story-link text-sm">Clear filters</button>
              <p className="text-muted-foreground text-sm mt-6">Or <Link href="/contact" className="text-primary story-link">enquire about a bespoke piece.</Link></p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {paged.map(p => <ProductCard key={p.slug} p={p} />)}
              </div>
              {totalPages > 1 && (
                <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
                  <button
                    onClick={() => goTo(page - 1)}
                    disabled={page === 1}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-border text-foreground/75 hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-foreground/75"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {pageNumbers.map((n, i) =>
                    n === "…" ? (
                      <span key={`e-${i}`} className="px-2 text-muted-foreground">…</span>
                    ) : (
                      <button
                        key={n}
                        onClick={() => goTo(n)}
                        aria-current={n === page ? "page" : undefined}
                        className={`h-10 w-10 inline-flex items-center justify-center rounded-full text-sm transition ${
                          n === page
                            ? "bg-primary text-primary-foreground border border-primary"
                            : "border border-border text-foreground/75 hover:border-primary hover:text-primary"
                        }`}
                      >
                        {n}
                      </button>
                    )
                  )}
                  <button
                    onClick={() => goTo(page + 1)}
                    disabled={page === totalPages}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-border text-foreground/75 hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-foreground/75"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      <section className="px-6 lg:px-12 py-16 max-w-screen-2xl mx-auto border-t border-border">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl">Luxury furniture, crafted in London</h2>
          <p className="mt-4 text-foreground/75 leading-relaxed">
            Every Astley piece is made to order in our London atelier — bespoke sofas, solid-wood dining tables,
            upholstered beds and accent seating in walnut, oak, linen and leather. Browse collections below or{" "}
            <Link href="/custom-orders" className="story-link">commission a bespoke piece</Link>.
          </p>
        </div>
        <h3 className="text-xs uppercase tracking-[0.25em] text-primary mb-4">Shop by collection</h3>
        <div className="flex flex-wrap gap-3 mb-8">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="px-4 py-2 border border-border text-sm hover:border-primary hover:text-primary transition-colors"
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/best-sellers" className="story-link">Best sellers</Link>
          <Link href="/new-arrivals" className="story-link">New arrivals</Link>
          <Link href="/services" className="story-link">Interior design</Link>
          <Link href="/faq" className="story-link">FAQ</Link>
          <Link href="/contact" className="story-link">Contact atelier</Link>
        </div>
      </section>
    </>
  );
}
