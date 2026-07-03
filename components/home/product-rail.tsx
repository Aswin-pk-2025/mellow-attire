import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";

/** Horizontal scroll rail of products, used for New Arrivals / Trending / Best Sellers. */
export function ProductRail({ products }: { products: Product[] }) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
      {products.map((p) => (
        <div key={p.id} className="w-[70vw] shrink-0 snap-start sm:w-[45vw] md:w-auto">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}
