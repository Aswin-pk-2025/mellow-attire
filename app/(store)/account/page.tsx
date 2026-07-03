"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  User, MapPin, Package, Heart, Clock, KeyRound, LogOut, Camera,
} from "lucide-react";
import { PRODUCTS, ADMIN_ORDERS } from "@/lib/data";
import { useWishlist } from "@/store/wishlist";
import { useRecentlyViewed } from "@/store/recently-viewed";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product/product-card";

type Tab = "profile" | "addresses" | "orders" | "wishlist" | "recent" | "password";

const NAV: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "profile", label: "Profile", icon: User },
  { key: "orders", label: "Order History", icon: Package },
  { key: "addresses", label: "Addresses", icon: MapPin },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "recent", label: "Recently Viewed", icon: Clock },
  { key: "password", label: "Password", icon: KeyRound },
];

export default function AccountPage() {
  const [tab, setTab] = React.useState<Tab>("profile");
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const wishIds = useWishlist((s) => s.ids);
  const recentIds = useRecentlyViewed((s) => s.ids);
  const wishItems = PRODUCTS.filter((p) => wishIds.includes(p.id));
  const recentItems = recentIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean) as typeof PRODUCTS;

  return (
    <div className="container-luxe py-12">
      <p className="eyebrow">My Account</p>
      <h1 className="mt-2 font-serif text-4xl font-light">Hello, John</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside>
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => setTab(n.key)}
                className={cn(
                  "flex items-center gap-3 whitespace-nowrap rounded-md px-4 py-3 text-sm transition-colors",
                  tab === n.key ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <n.icon size={16} /> {n.label}
              </button>
            ))}
            <Link
              href="/login"
              className="flex items-center gap-3 whitespace-nowrap rounded-md px-4 py-3 text-sm text-muted-foreground hover:text-[#8C3B32]"
            >
              <LogOut size={16} /> Logout
            </Link>
          </nav>
        </aside>

        {/* Content */}
        <div>
          {tab === "profile" && (
            <Panel title="Profile & Personal Information">
              <div className="mb-8 flex items-center gap-5">
                <div className="relative h-20 w-20 overflow-hidden rounded-full bg-muted">
                  <Image
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                  <button className="absolute inset-0 flex items-center justify-center bg-ink/40 opacity-0 transition-opacity hover:opacity-100">
                    <Camera size={18} className="text-ivory" />
                  </button>
                </div>
                <div>
                  <p className="font-serif text-xl">John Doe</p>
                  <p className="text-sm text-muted-foreground">Member since 2026</p>
                </div>
              </div>
              <div className="grid max-w-lg gap-4 sm:grid-cols-2">
                <Field label="Full Name"><Input defaultValue="John Doe" /></Field>
                <Field label="Email"><Input defaultValue="john@email.com" /></Field>
                <Field label="Phone"><Input defaultValue="9876543210" /></Field>
                <Field label="Date of Birth"><Input type="date" /></Field>
              </div>
              <Button variant="gold" className="mt-6">Save Changes</Button>
            </Panel>
          )}

          {tab === "orders" && (
            <Panel title="Order History">
              <div className="divide-y divide-border">
                {ADMIN_ORDERS.slice(0, 4).map((o) => (
                  <div key={o.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-medium">{o.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {o.createdAt} · {o.items} item{o.items > 1 ? "s" : ""}
                      </p>
                    </div>
                    <span className="text-sm">{formatPrice(o.total)}</span>
                    <Badge variant={o.status === "Delivered" ? "forest" : "muted"}>{o.status}</Badge>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {tab === "addresses" && (
            <Panel title="Address Management">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-gold/50 p-5">
                  <Badge variant="gold" className="mb-3">Default</Badge>
                  <p className="font-medium">John Doe</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    221B, Marine Drive, Kochi, Kerala 682016<br />+91 98765 43210
                  </p>
                </div>
                <button className="flex min-h-[140px] items-center justify-center rounded-md border border-dashed border-border text-sm text-muted-foreground hover:border-gold hover:text-gold">
                  + Add new address
                </button>
              </div>
            </Panel>
          )}

          {tab === "wishlist" && (
            <Panel title="Wishlist">
              {!mounted ? null : wishItems.length === 0 ? (
                <Empty label="Your wishlist is empty." />
              ) : (
                <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
                  {wishItems.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              )}
            </Panel>
          )}

          {tab === "recent" && (
            <Panel title="Recently Viewed">
              {!mounted ? null : recentItems.length === 0 ? (
                <Empty label="You haven't viewed any pieces yet." />
              ) : (
                <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
                  {recentItems.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              )}
            </Panel>
          )}

          {tab === "password" && (
            <Panel title="Change Password">
              <div className="grid max-w-sm gap-4">
                <Field label="Current Password"><Input type="password" /></Field>
                <Field label="New Password"><Input type="password" /></Field>
                <Field label="Confirm New Password"><Input type="password" /></Field>
              </div>
              <Button variant="gold" className="mt-6">Update Password</Button>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-6 font-serif text-2xl">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs uppercase tracking-luxe text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <div className="flex min-h-[30vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <Button asChild variant="outline"><Link href="/products">Browse the Collection</Link></Button>
    </div>
  );
}
