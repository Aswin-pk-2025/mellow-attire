"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { useWishlist } from "@/store/wishlist";

export function ProductCard({ product }: { product: Product }) {
  const { ids, toggle } = useWishlist();
  const wished = ids.includes(product.id);
  const off = discountPercent(product.price, product.discountPrice);
  const effective = product.discountPrice ?? product.price;

  return (
    <div className="group relative flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-md bg-muted"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.04]"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-700 ease-luxe group-hover:opacity-100"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.newArrival && <Badge variant="outline" className="bg-background/80 backdrop-blur">New</Badge>}
          {off > 0 && <Badge variant="gold">-{off}%</Badge>}
        </div>
      </Link>

      <button
        type="button"
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggle(product.id)}
        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-colors hover:text-gold"
      >
        <Heart size={16} className={cn(wished && "fill-gold text-gold")} />
      </button>

      <div className="mt-4 space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="link-underline text-sm font-medium"
          >
            {product.name}
          </Link>
        </div>
        <p className="text-xs capitalize text-muted-foreground">
          {product.categorySlug} · {product.gender}
        </p>
        <Rating value={product.rating} count={product.reviewCount} />
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-sm">{formatPrice(effective)}</span>
          {off > 0 && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
