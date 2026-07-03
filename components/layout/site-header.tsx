"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchOverlay } from "./search-overlay";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "New Arrivals", href: "/products?sort=newest" },
  { label: "Women", href: "/products?gender=women" },
  { label: "Men", href: "/products?gender=men" },
  { label: "Collection", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function useMounted() {
  const [m, setM] = React.useState(false);
  React.useEffect(() => setM(true), []);
  return m;
}

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const mounted = useMounted();
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishCount = useWishlist((s) => s.ids.length);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-ink text-ivory">
        <div className="container-luxe flex h-9 items-center justify-center overflow-hidden">
          <p className="text-[11px] uppercase tracking-luxe">
            Complimentary shipping on orders over ₹4,999 · Wear Beyond Trends
          </p>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-colors duration-300",
          scrolled
            ? "border-border bg-background/90 backdrop-blur"
            : "border-transparent bg-background",
        )}
      >
        <div className="container-luxe flex h-20 items-center justify-between gap-4">
          {/* Left: mobile menu + nav */}
          <div className="flex flex-1 items-center gap-6">
            <button
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
            <nav className="hidden items-center gap-6 lg:flex">
              {NAV.slice(0, 4).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-underline text-xs uppercase tracking-luxe text-foreground/80 hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: logo */}
          <Logo compact />

          {/* Right: actions */}
          <div className="flex flex-1 items-center justify-end gap-1 md:gap-2">
            <nav className="mr-2 hidden items-center gap-6 lg:flex">
              {NAV.slice(4).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-underline text-xs uppercase tracking-luxe text-foreground/80 hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:text-gold"
            >
              <Search size={18} />
            </button>
            <ThemeToggle />
            <Link
              href="/account"
              aria-label="Account"
              className="hidden h-9 w-9 items-center justify-center rounded-md hover:text-gold md:inline-flex"
            >
              <User size={18} />
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-md hover:text-gold"
            >
              <Heart size={18} />
              {mounted && wishCount > 0 && <Count>{wishCount}</Count>}
            </Link>
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-md hover:text-gold"
            >
              <ShoppingBag size={18} />
              {mounted && cartCount > 0 && <Count>{cartCount}</Count>}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-4/5 max-w-sm bg-background p-6 shadow-lift">
            <div className="mb-8 flex items-center justify-between">
              <Logo compact />
              <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-4 font-serif text-lg"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/account"
                onClick={() => setMenuOpen(false)}
                className="py-4 font-serif text-lg"
              >
                Account
              </Link>
            </nav>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function Count({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-white">
      {children}
    </span>
  );
}
