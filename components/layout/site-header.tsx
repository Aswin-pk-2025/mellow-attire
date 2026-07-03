"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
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
        <div className="container-luxe flex h-24 items-center justify-between gap-4">
          {/* Left: mobile menu + logo */}
          <div className="flex items-center gap-2">
            <button
              className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-gold/10 hover:text-gold lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
            <Logo />
          </div>

          {/* Center: nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="link-underline text-xs uppercase tracking-luxe text-foreground/80 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: actions */}
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <IconLink href="/account" label="Account" className="hidden md:inline-flex">
              <User size={19} strokeWidth={1.6} />
            </IconLink>
            <IconLink href="/wishlist" label="Wishlist">
              <Heart size={19} strokeWidth={1.6} />
              {mounted && wishCount > 0 && <Count>{wishCount}</Count>}
            </IconLink>
            <IconLink href="/cart" label="Cart">
              <ShoppingBag size={19} strokeWidth={1.6} />
              {mounted && cartCount > 0 && <Count>{cartCount}</Count>}
            </IconLink>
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
              <Logo />
              <button
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-gold/10 hover:text-gold"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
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
    </>
  );
}

function IconLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-all duration-200 hover:bg-gold/10 hover:text-gold active:scale-95",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function Count({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-white ring-2 ring-background">
      {children}
    </span>
  );
}
