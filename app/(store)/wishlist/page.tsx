"use client";

import * as React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { useWishlist } from "@/store/wishlist";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { ids, clear } = useWishlist();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const items = PRODUCTS.filter((p) => ids.includes(p.id));

  if (!mounted) return <div className="container-luxe py-24" />;

  return (
    <div className="container-luxe py-12">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="eyebrow">Saved for later</p>
          <h1 className="mt-2 font-serif text-4xl font-light">Wishlist</h1>
        </div>
        {items.length > 0 && (
          <button onClick={clear} className="text-xs uppercase tracking-luxe text-muted-foreground hover:text-gold">
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-6 text-center">
          <Heart size={40} strokeWidth={1} className="text-muted-foreground" />
          <div>
            <h2 className="font-serif text-2xl">Nothing saved yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tap the heart on any piece to save it here.
            </p>
          </div>
          <Button asChild variant="gold" size="lg">
            <Link href="/products">Browse the Collection</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
