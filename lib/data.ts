import type {
  AdminOrder,
  Banner,
  Brand,
  Category,
  Product,
  Review,
  Testimonial,
} from "./types";

/** Unsplash helper — remote fashion imagery (whitelisted in next.config.mjs). */
const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES: Category[] = [
  { id: "c1", name: "Shirts", slug: "shirts", image: img("1596755094514-f87e34085b2c") },
  { id: "c2", name: "Trousers", slug: "trousers", image: img("1594633312681-425c7b97ccd1") },
  { id: "c3", name: "Dresses", slug: "dresses", image: img("1595777457583-95e059d581b8") },
  { id: "c4", name: "Outerwear", slug: "outerwear", image: img("1591047139829-d91aecb6caea") },
  { id: "c5", name: "Knitwear", slug: "knitwear", image: img("1576871337622-98d48d1cf531") },
  { id: "c6", name: "Accessories", slug: "accessories", image: img("1523170335258-f5ed11844a49") },
];

export const BRANDS: Brand[] = [
  { id: "b1", name: "Mellow Atelier", slug: "mellow-atelier" },
  { id: "b2", name: "Maison Nord", slug: "maison-nord" },
  { id: "b3", name: "Studio Ivoire", slug: "studio-ivoire" },
  { id: "b4", name: "Terra Linen", slug: "terra-linen" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = [
  { name: "Black", hex: "#111110" },
  { name: "Ivory", hex: "#F7F4ED" },
  { name: "Beige", hex: "#E8E0D3" },
  { name: "Champagne", hex: "#B8935A" },
  { name: "Forest", hex: "#2F4A3A" },
];

function makeProduct(p: Partial<Product> & Pick<Product, "name" | "slug" | "price" | "categorySlug" | "images">): Product {
  return {
    id: p.id ?? p.slug,
    sku: p.sku ?? `MA-${p.slug.slice(0, 6).toUpperCase()}`,
    description:
      p.description ??
      "A quiet-luxury essential cut from premium natural fibres. Designed in-house and made to last beyond a single season — considered proportions, a refined drape, and finishing you can feel.",
    shortDescription: p.shortDescription ?? "Considered proportions in premium natural fibres.",
    brandSlug: p.brandSlug ?? "mellow-atelier",
    gender: p.gender ?? "unisex",
    discountPrice: p.discountPrice ?? null,
    stock: p.stock ?? 24,
    status: "active",
    featured: p.featured ?? false,
    trending: p.trending ?? false,
    bestSeller: p.bestSeller ?? false,
    newArrival: p.newArrival ?? false,
    sizes: p.sizes ?? SIZES,
    colors: p.colors ?? COLORS.slice(0, 4),
    materials: p.materials ?? ["Linen", "Organic Cotton"],
    rating: p.rating ?? 4.6,
    reviewCount: p.reviewCount ?? 42,
    features: p.features ?? [
      "Cut from long-staple natural fibres",
      "Garment-dyed for depth of colour",
      "Reinforced seams and horn buttons",
      "Responsibly sourced materials",
    ],
    specifications: p.specifications ?? [
      { label: "Fit", value: "Relaxed" },
      { label: "Composition", value: "100% Linen" },
      { label: "Care", value: "Machine wash cold" },
      { label: "Origin", value: "Made in India" },
    ],
    seo: p.seo ?? {
      title: `${p.name} — Mellow Attire`,
      description: p.shortDescription ?? "Quiet-luxury fashion by Mellow Attire.",
      keywords: [p.name.toLowerCase(), "mellow attire", "quiet luxury"],
    },
    createdAt: p.createdAt ?? "2026-05-01",
    ...p,
  } as Product;
}

export const PRODUCTS: Product[] = [
  makeProduct({
    id: "p1", name: "Classic Linen Shirt", slug: "classic-linen-shirt",
    price: 2499, categorySlug: "shirts", gender: "men",
    featured: true, bestSeller: true, newArrival: true, trending: true,
    images: [img("1596755094514-f87e34085b2c"), img("1602810318383-e386cc2a3ccf"), img("1620012253295-c15cc3e65df4")],
    shortDescription: "Breathable pure-linen shirt with a relaxed drape.",
    materials: ["Linen"],
  }),
  makeProduct({
    id: "p2", name: "Tailored Wool Trousers", slug: "tailored-wool-trousers",
    price: 4299, discountPrice: 3499, categorySlug: "trousers", gender: "men",
    featured: true, bestSeller: true,
    images: [img("1594633312681-425c7b97ccd1"), img("1473966968600-fa801b869a1a")],
    shortDescription: "High-rise wool trousers with a clean, tapered line.",
    materials: ["Virgin Wool"],
  }),
  makeProduct({
    id: "p3", name: "Ivory Slip Dress", slug: "ivory-slip-dress",
    price: 5999, categorySlug: "dresses", gender: "women",
    featured: true, trending: true, newArrival: true, brandSlug: "studio-ivoire",
    images: [img("1595777457583-95e059d581b8"), img("1566174053879-31528523f8ae")],
    shortDescription: "Bias-cut satin slip with a whisper-soft finish.",
    materials: ["Silk"], rating: 4.8, reviewCount: 68,
  }),
  makeProduct({
    id: "p4", name: "Camel Wool Overcoat", slug: "camel-wool-overcoat",
    price: 12999, discountPrice: 10499, categorySlug: "outerwear", gender: "unisex",
    featured: true, bestSeller: true, trending: true, brandSlug: "maison-nord",
    images: [img("1591047139829-d91aecb6caea"), img("1544022613-e87ca75a784a")],
    shortDescription: "An unstructured double-face wool coat in warm camel.",
    materials: ["Wool", "Cashmere"], rating: 4.9, reviewCount: 91,
  }),
  makeProduct({
    id: "p5", name: "Merino Crew Knit", slug: "merino-crew-knit",
    price: 3799, categorySlug: "knitwear", gender: "unisex",
    trending: true, newArrival: true,
    images: [img("1576871337622-98d48d1cf531"), img("1618354691373-d851c5c3a990")],
    shortDescription: "Fine-gauge merino knit in an easy everyday crew.",
    materials: ["Merino Wool"],
  }),
  makeProduct({
    id: "p6", name: "Leather Card Holder", slug: "leather-card-holder",
    price: 1899, categorySlug: "accessories", gender: "unisex",
    bestSeller: true,
    images: [img("1523170335258-f5ed11844a49"), img("1627123424574-724758594e93")],
    shortDescription: "Vegetable-tanned leather holder that patinas with age.",
    materials: ["Full-grain Leather"], sizes: ["One Size"],
  }),
  makeProduct({
    id: "p7", name: "Oversized Poplin Shirt", slug: "oversized-poplin-shirt",
    price: 2799, categorySlug: "shirts", gender: "women",
    newArrival: true, trending: true, brandSlug: "studio-ivoire",
    images: [img("1554568218-0f1715e72254"), img("1585487000160-6ebcfceb0d03")],
    shortDescription: "Crisp cotton poplin with a fluid oversized silhouette.",
    materials: ["Organic Cotton"],
  }),
  makeProduct({
    id: "p8", name: "Pleated Midi Skirt", slug: "pleated-midi-skirt",
    price: 3299, discountPrice: 2699, categorySlug: "dresses", gender: "women",
    images: [img("1583496661160-fb5886a0aaaa"), img("1594633313593-bab3825d0caf")],
    shortDescription: "Sunray-pleated midi with a soft, moving hem.",
    materials: ["Recycled Polyester"], newArrival: true,
  }),
  makeProduct({
    id: "p9", name: "Relaxed Linen Trousers", slug: "relaxed-linen-trousers",
    price: 2999, categorySlug: "trousers", gender: "unisex",
    bestSeller: true, brandSlug: "terra-linen",
    images: [img("1473966968600-fa801b869a1a"), img("1624378439575-d8705ad7ae80")],
    shortDescription: "Drawstring linen trousers for warm-weather ease.",
    materials: ["Linen"],
  }),
  makeProduct({
    id: "p10", name: "Cashmere Scarf", slug: "cashmere-scarf",
    price: 4499, categorySlug: "accessories", gender: "unisex",
    featured: true, trending: true,
    images: [img("1601924994987-69e26d50dc26"), img("1520903920243-00d872a2d1c9")],
    shortDescription: "Feather-light cashmere in an oversized wrap.",
    materials: ["Cashmere"], sizes: ["One Size"], rating: 4.7, reviewCount: 55,
  }),
  makeProduct({
    id: "p11", name: "Quilted Field Jacket", slug: "quilted-field-jacket",
    price: 8999, categorySlug: "outerwear", gender: "men",
    newArrival: true, brandSlug: "maison-nord",
    images: [img("1544022613-e87ca75a784a"), img("1551028719-00167b16eac5")],
    shortDescription: "Diamond-quilted jacket with a weather-ready shell.",
    materials: ["Recycled Nylon"],
  }),
  makeProduct({
    id: "p12", name: "Ribbed Wool Cardigan", slug: "ribbed-wool-cardigan",
    price: 5299, discountPrice: 4299, categorySlug: "knitwear", gender: "women",
    bestSeller: true, trending: true, brandSlug: "studio-ivoire",
    images: [img("1618354691373-d851c5c3a990"), img("1576871337622-98d48d1cf531")],
    shortDescription: "A softly ribbed cardigan with tonal horn buttons.",
    materials: ["Lambswool"], rating: 4.8, reviewCount: 73,
  }),
];

export const TESTIMONIALS: Testimonial[] = [
  { id: "t1", author: "Ananya R.", location: "Mumbai", rating: 5, quote: "The linen shirt is the softest thing I own. It only gets better with every wash — truly beyond trends." },
  { id: "t2", author: "Kabir S.", location: "Bengaluru", rating: 5, quote: "Understated, beautifully made, and the fit is impeccable. Mellow Attire has quietly become my whole wardrobe." },
  { id: "t3", author: "Meera T.", location: "Kochi", rating: 4, quote: "Ordering over WhatsApp felt personal and easy. The overcoat arrived wrapped like a gift." },
  { id: "t4", author: "Rohan D.", location: "Delhi", rating: 5, quote: "Finally, quiet luxury that isn't loud about it. The fabrics feel considered, not flashy." },
];

export const BANNERS: Banner[] = [
  {
    id: "hero1",
    title: "Wear Beyond Trends",
    subtitle: "The Autumn Atelier — quiet luxury cut from natural fibres, made to outlast the season.",
    cta: "Explore the Collection",
    href: "/products",
    image: img("1490481651871-ab68de25d43d", 1600),
  },
];

export const POPULAR_SEARCHES = [
  "Linen shirt",
  "Wool overcoat",
  "Slip dress",
  "Cashmere scarf",
  "Trousers",
];

export const REVIEWS: Review[] = [
  { id: "r1", productId: "p1", author: "Ananya R.", rating: 5, title: "A forever piece", body: "Impeccable drape and the linen softens beautifully. Worth every rupee.", createdAt: "2026-06-02", approved: true },
  { id: "r2", productId: "p1", author: "Kabir S.", rating: 4, title: "Great everyday shirt", body: "Fits true to size, breathable in Indian summers. Wish it came in more colours.", createdAt: "2026-05-20", approved: true },
  { id: "r3", productId: "p4", author: "Meera T.", rating: 5, title: "The coat of the season", body: "Warm without weight, and the camel colour goes with everything.", createdAt: "2026-06-10", approved: true },
];

// Sample orders for the admin dashboard (mock).
export const ADMIN_ORDERS: AdminOrder[] = [
  { id: "MA-1042", customer: "John Doe", phone: "9876543210", items: 2, total: 4998, status: "Pending", createdAt: "2026-07-03" },
  { id: "MA-1041", customer: "Ananya R.", phone: "9812345670", items: 1, total: 10499, status: "Confirmed", createdAt: "2026-07-02" },
  { id: "MA-1040", customer: "Kabir S.", phone: "9900112233", items: 3, total: 9097, status: "Shipped", createdAt: "2026-07-01" },
  { id: "MA-1039", customer: "Meera T.", phone: "9700456123", items: 1, total: 5999, status: "Delivered", createdAt: "2026-06-29" },
  { id: "MA-1038", customer: "Rohan D.", phone: "9820098200", items: 2, total: 7098, status: "Contacted", createdAt: "2026-06-28" },
  { id: "MA-1037", customer: "Priya N.", phone: "9345612789", items: 1, total: 2699, status: "Cancelled", createdAt: "2026-06-27" },
];

// ---- Query helpers (stand in for the REST API until the backend exists) ----

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id,
  ).slice(0, limit);
}

export function getReviewsForProduct(productId: string) {
  return REVIEWS.filter((r) => r.productId === productId && r.approved);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categorySlug.includes(q) ||
      p.materials.some((m) => m.toLowerCase().includes(q)),
  ).slice(0, 6);
}
