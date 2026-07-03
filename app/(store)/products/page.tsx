import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsClient } from "@/components/product/products-client";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Browse the full Mellow Attire collection — quiet-luxury shirts, trousers, dresses, outerwear, knitwear and accessories.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-luxe py-20 text-center text-muted-foreground">Loading collection…</div>}>
      <ProductsClient />
    </Suspense>
  );
}
