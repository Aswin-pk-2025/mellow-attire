"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { POPULAR_SEARCHES, searchProducts } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = React.useState("");
  const router = useRouter();
  const results = React.useMemo(() => searchProducts(query), [query]);

  React.useEffect(() => {
    if (open) setQuery("");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-sm">
      <div className="container-luxe pt-8">
        <div className="flex items-center gap-4 border-b border-border pb-4">
          <Search size={20} className="text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) go(`/products/${results[0].slug}`);
            }}
            placeholder="Search for linen shirts, overcoats, scarves…"
            className="w-full bg-transparent font-serif text-2xl outline-none placeholder:text-muted-foreground md:text-3xl"
          />
          <button aria-label="Close search" onClick={onClose} className="hover:text-gold">
            <X size={22} />
          </button>
        </div>

        {!query && (
          <div className="mt-8">
            <p className="eyebrow mb-4">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-gold hover:text-gold"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {query && (
          <div className="mt-6 max-h-[60vh] space-y-2 overflow-y-auto">
            {results.length === 0 && (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No matches for “{query}”.
              </p>
            )}
            {results.map((p) => (
              <button
                key={p.id}
                onClick={() => go(`/products/${p.slug}`)}
                className="flex w-full items-center gap-4 rounded-md p-2 text-left transition-colors hover:bg-muted"
              >
                <div className="relative h-16 w-14 overflow-hidden rounded-sm bg-muted">
                  <Image src={p.images[0]} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs capitalize text-muted-foreground">{p.categorySlug}</p>
                </div>
                <span className="text-sm">{formatPrice(p.discountPrice ?? p.price)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
