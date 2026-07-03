"use client";

import * as React from "react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

const TABS = ["Description", "Specifications", "Materials", "Shipping & Returns"] as const;
type Tab = (typeof TABS)[number];

export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = React.useState<Tab>("Description");

  return (
    <div>
      <div className="flex flex-wrap gap-6 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "-mb-px border-b-2 pb-3 text-xs uppercase tracking-luxe transition-colors",
              tab === t
                ? "border-gold text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="py-8 text-sm leading-relaxed text-muted-foreground">
        {tab === "Description" && (
          <div className="space-y-6">
            <p className="max-w-prose">{product.description}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "Specifications" && (
          <dl className="max-w-md divide-y divide-border">
            {product.specifications.map((s) => (
              <div key={s.label} className="flex justify-between py-3">
                <dt className="text-foreground">{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "Materials" && (
          <div className="space-y-3">
            <p>Crafted from responsibly sourced natural fibres:</p>
            <div className="flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <span key={m} className="rounded-full border border-border px-4 py-1.5 text-xs">
                  {m}
                </span>
              ))}
            </div>
          </div>
        )}

        {tab === "Shipping & Returns" && (
          <div className="max-w-prose space-y-4">
            <p>
              <span className="text-foreground">Shipping.</span> Complimentary
              shipping on orders over ₹4,999. Orders are dispatched within 2–4
              business days and delivered across India in 3–7 days.
            </p>
            <p>
              <span className="text-foreground">Returns.</span> Enjoy a 14-day
              return window on unworn pieces with tags intact. Initiate a return
              via WhatsApp and our concierge will guide you.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
