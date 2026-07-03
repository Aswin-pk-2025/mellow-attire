import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";
import { Reveal } from "@/components/ui/reveal";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center">
        <p className="font-serif text-2xl">Nothing here yet</p>
        <p className="text-sm text-muted-foreground">
          Try adjusting your filters or search.
        </p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 0.05}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
