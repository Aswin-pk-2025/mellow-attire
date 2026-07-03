"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import type { Product } from "@/lib/types";
import { discountPercent } from "@/lib/utils";
import { ProductGrid } from "@/components/product/product-grid";
import { EMPTY_FILTERS, FiltersSidebar, type Filters } from "./filters-sidebar";
import { Button } from "@/components/ui/button";

type Sort = "newest" | "price-asc" | "price-desc" | "popular" | "best-selling" | "rating";

const SORT_OPTIONS: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Popular" },
  { value: "best-selling", label: "Best Selling" },
  { value: "rating", label: "Highest Rated" },
];

const PAGE_SIZE = 8;

function sortProducts(list: Product[], sort: Sort): Product[] {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    case "price-desc":
      return copy.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "popular":
      return copy.sort((a, b) => b.reviewCount - a.reviewCount);
    case "best-selling":
      return copy.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    default:
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}

export function ProductsClient() {
  const params = useSearchParams();
  const [filters, setFilters] = React.useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = React.useState<Sort>("newest");
  const [visible, setVisible] = React.useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const sentinel = React.useRef<HTMLDivElement>(null);

  // Seed filters/sort from URL query (?category=, ?gender=, ?sort=)
  React.useEffect(() => {
    const next = { ...EMPTY_FILTERS };
    const cat = params.get("category");
    const gender = params.get("gender");
    if (cat) next.categories = [cat];
    if (gender) next.genders = [gender];
    setFilters(next);
    const s = params.get("sort");
    if (s && SORT_OPTIONS.some((o) => o.value === s)) setSort(s as Sort);
  }, [params]);

  const filtered = React.useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.categorySlug)) return false;
      if (filters.genders.length && !filters.genders.includes(p.gender)) return false;
      if (filters.brands.length && !filters.brands.includes(p.brandSlug)) return false;
      if (filters.sizes.length && !filters.sizes.some((s) => p.sizes.includes(s))) return false;
      if (filters.colors.length && !filters.colors.some((c) => p.colors.some((pc) => pc.name === c))) return false;
      if (filters.materials.length && !filters.materials.some((m) => p.materials.includes(m))) return false;
      if ((p.discountPrice ?? p.price) > filters.maxPrice) return false;
      if (filters.inStockOnly && p.stock <= 0) return false;
      if (filters.minRating && p.rating < filters.minRating) return false;
      if (filters.onSaleOnly && discountPercent(p.price, p.discountPrice) === 0) return false;
      return true;
    });
    return sortProducts(list, sort);
  }, [filters, sort]);

  React.useEffect(() => setVisible(PAGE_SIZE), [filtered.length, sort]);

  // Infinite scroll
  React.useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible((v) => Math.min(v + PAGE_SIZE, filtered.length));
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [filtered.length]);

  const shown = filtered.slice(0, visible);

  return (
    <div className="container-luxe py-10 md:py-14">
      <div className="mb-8 flex flex-col gap-2">
        <p className="eyebrow">The Collection</p>
        <h1 className="font-serif text-4xl font-light md:text-5xl">All Pieces</h1>
        <p className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 border-y border-border py-3">
        <button
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-2 text-sm lg:hidden"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
        <div className="ml-auto flex items-center gap-2">
          <label className="text-xs uppercase tracking-luxe text-muted-foreground">Sort</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-28">
            <FiltersSidebar filters={filters} setFilters={setFilters} />
          </div>
        </aside>

        <div className="flex-1">
          <ProductGrid products={shown} />
          {visible < filtered.length && (
            <div className="mt-12 flex flex-col items-center gap-4">
              <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Load more
              </Button>
              <div ref={sentinel} className="h-px w-full" />
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm overflow-y-auto bg-background p-6 shadow-lift">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-serif text-xl">Filters</p>
              <button aria-label="Close filters" onClick={() => setDrawerOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <FiltersSidebar filters={filters} setFilters={setFilters} />
            <Button variant="gold" className="mt-6 w-full" onClick={() => setDrawerOpen(false)}>
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
