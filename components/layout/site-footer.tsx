import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "/products?sort=newest" },
      { label: "Women", href: "/products?gender=women" },
      { label: "Men", href: "/products?gender=men" },
      { label: "Best Sellers", href: "/products?sort=best-selling" },
      { label: "Accessories", href: "/products?category=accessories" },
    ],
  },
  {
    title: "Maison",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Craftsmanship", href: "/about#craftsmanship" },
      { label: "Sustainability", href: "/about#sustainability" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Return Policy", href: "/return-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-luxe grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="text-ivory [&_*]:text-ivory">
            <Logo showTagline />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/70">
            Quiet luxury for a considered wardrobe. Designed to be worn, loved,
            and kept — season after season.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
                aria-label="Social link"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="mb-4 text-xs uppercase tracking-luxe text-ivory/60">
              {col.title}
            </h3>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/50 md:flex-row">
          <p>© {new Date().getFullYear()} Mellow Attire. All rights reserved.</p>
          <p>Wear Beyond Trends</p>
        </div>
      </div>
    </footer>
  );
}
