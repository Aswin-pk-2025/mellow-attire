"use client";

import * as React from "react";
import { Heart, Minus, Plus, Check } from "lucide-react";
import type { Product, CartLine } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { CheckoutDialog } from "@/components/checkout/checkout-dialog";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";

export function ProductPurchase({ product }: { product: Product }) {
  const [size, setSize] = React.useState<string | undefined>(
    product.sizes.length === 1 ? product.sizes[0] : undefined,
  );
  const [color, setColor] = React.useState(product.colors[0]?.name);
  const [qty, setQty] = React.useState(1);
  const [added, setAdded] = React.useState(false);
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [needSize, setNeedSize] = React.useState(false);

  const addItem = useCart((s) => s.addItem);
  const { ids, toggle } = useWishlist();
  const wished = ids.includes(product.id);

  const effective = product.discountPrice ?? product.price;
  const off = discountPercent(product.price, product.discountPrice);

  const buildLine = (): CartLine => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    price: effective,
    size,
    color,
    quantity: qty,
  });

  const requireSize = () => {
    if (!size && product.sizes.length > 1) {
      setNeedSize(true);
      return false;
    }
    return true;
  };

  const onAdd = () => {
    if (!requireSize()) return;
    addItem(buildLine());
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const onBuyNow = () => {
    if (!requireSize()) return;
    setCheckoutOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="eyebrow">{product.categorySlug}</p>
        <h1 className="font-serif text-3xl font-light md:text-4xl">{product.name}</h1>
        <Rating value={product.rating} count={product.reviewCount} />
        <div className="flex items-center gap-3 pt-1">
          <span className="text-2xl">{formatPrice(effective)}</span>
          {off > 0 && (
            <>
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
              <Badge variant="gold">-{off}%</Badge>
            </>
          )}
        </div>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>
      </div>

      {/* Color */}
      {product.colors.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-luxe text-muted-foreground">
            Color — <span className="text-foreground">{color}</span>
          </p>
          <div className="flex gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                aria-label={c.name}
                onClick={() => setColor(c.name)}
                className={cn(
                  "h-9 w-9 rounded-full border-2 transition-transform",
                  color === c.name ? "border-gold scale-110" : "border-border",
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Size */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-luxe text-muted-foreground">Size</p>
          <button className="text-xs text-muted-foreground underline-offset-2 hover:underline">
            Size guide
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => {
                setSize(s);
                setNeedSize(false);
              }}
              className={cn(
                "min-w-[3rem] rounded-sm border px-3 py-2.5 text-sm transition-colors",
                size === s
                  ? "border-gold bg-gold text-white"
                  : "border-foreground/20 hover:border-gold",
              )}
            >
              {s}
            </button>
          ))}
        </div>
        {needSize && <p className="text-xs text-[#8C3B32]">Please select a size.</p>}
      </div>

      {/* Quantity */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-luxe text-muted-foreground">Quantity</p>
        <div className="inline-flex items-center rounded-md border border-border">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center hover:text-gold"
          >
            <Minus size={16} />
          </button>
          <span className="w-10 text-center text-sm">{qty}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="flex h-11 w-11 items-center justify-center hover:text-gold"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <Button onClick={onBuyNow} variant="goldGradient" size="lg" className="flex-1">
          Buy Now
        </Button>
        <Button onClick={onAdd} variant="outline" size="lg" className="flex-1">
          {added ? (
            <>
              <Check size={16} /> Added
            </>
          ) : (
            "Add to Cart"
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Wishlist"
          onClick={() => toggle(product.id)}
          className="h-14 w-14 border border-border"
        >
          <Heart size={18} className={cn(wished && "fill-gold text-gold")} />
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        {product.stock > 0 ? (
          <span className="text-forest">In stock — ships in 2–4 days</span>
        ) : (
          <span className="text-[#8C3B32]">Currently out of stock</span>
        )}
      </p>

      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        lines={[buildLine()]}
      />
    </div>
  );
}
