"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckoutDialog } from "@/components/checkout/checkout-dialog";

const COUPONS: Record<string, number> = { MELLOW10: 0.1, WELCOME: 0.15 };

export default function CartPage() {
  const { items, updateQuantity, removeItem, applyCoupon, couponCode, clear } = useCart();
  const [code, setCode] = React.useState("");
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discountRate = couponCode ? COUPONS[couponCode] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate);
  const shipping = subtotal > 4999 || subtotal === 0 ? 0 : 199;
  const total = subtotal - discount + shipping;

  if (!mounted) return <div className="container-luxe py-24" />;

  if (items.length === 0) {
    return (
      <div className="container-luxe flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <ShoppingBag size={40} className="text-muted-foreground" strokeWidth={1} />
        <div>
          <h1 className="font-serif text-3xl font-light">Your bag is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Discover pieces made to be worn beyond trends.
          </p>
        </div>
        <Button asChild variant="gold" size="lg">
          <Link href="/products">Explore the Collection</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-luxe py-12">
      <h1 className="mb-10 font-serif text-4xl font-light">Shopping Bag</h1>

      <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
        {/* Line items */}
        <div className="divide-y divide-border">
          {items.map((line, i) => (
            <div key={i} className="flex gap-4 py-6 first:pt-0">
              <Link
                href={`/products/${line.slug}`}
                className="relative h-32 w-24 shrink-0 overflow-hidden rounded-md bg-muted"
              >
                <Image src={line.image} alt={line.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link href={`/products/${line.slug}`} className="font-medium hover:text-gold">
                      {line.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {[line.color, line.size].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <span className="text-sm">{formatPrice(line.price * line.quantity)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-md border border-border">
                    <button
                      aria-label="Decrease"
                      onClick={() => updateQuantity(line.productId, line.quantity - 1, line.size, line.color)}
                      className="flex h-9 w-9 items-center justify-center hover:text-gold"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm">{line.quantity}</span>
                    <button
                      aria-label="Increase"
                      onClick={() => updateQuantity(line.productId, line.quantity + 1, line.size, line.color)}
                      className="flex h-9 w-9 items-center justify-center hover:text-gold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(line.productId, line.size, line.color)}
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-[#8C3B32]"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div className="pt-6">
            <button onClick={clear} className="text-xs uppercase tracking-luxe text-muted-foreground hover:text-gold">
              Clear bag
            </button>
          </div>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-md border border-border bg-muted p-6 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl">Order Summary</h2>

          <div className="mt-5 flex gap-2">
            <Input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Coupon code"
            />
            <Button variant="outline" onClick={() => applyCoupon(code)}>
              Apply
            </Button>
          </div>
          {couponCode && discountRate > 0 && (
            <p className="mt-2 text-xs text-forest">Coupon “{couponCode}” applied.</p>
          )}
          {couponCode && discountRate === 0 && (
            <p className="mt-2 text-xs text-[#8C3B32]">Invalid coupon. Try MELLOW10.</p>
          )}

          <dl className="mt-6 space-y-3 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            {discount > 0 && <Row label="Discount" value={`- ${formatPrice(discount)}`} accent />}
            <Row
              label="Shipping (est.)"
              value={shipping === 0 ? "Free" : formatPrice(shipping)}
            />
            <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <Button
            variant="goldGradient"
            size="lg"
            className="mt-6 w-full"
            onClick={() => setCheckoutOpen(true)}
          >
            Checkout via WhatsApp
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Free shipping on orders over ₹4,999.
          </p>
        </aside>
      </div>

      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        lines={items}
        onComplete={clear}
      />
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={accent ? "text-forest" : ""}>{value}</dd>
    </div>
  );
}
