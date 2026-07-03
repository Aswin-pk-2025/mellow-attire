export type Gender = "men" | "women" | "unisex";

export type ProductStatus = "active" | "draft" | "archived";

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
  image?: string;
  description?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number; // 1-5
  title: string;
  body: string;
  createdAt: string;
  approved: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  brandSlug: string;
  gender: Gender;
  price: number;
  discountPrice?: number | null;
  stock: number;
  status: ProductStatus;
  featured: boolean;
  trending: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  sizes: string[];
  colors: { name: string; hex: string }[];
  materials: string[];
  images: string[];
  video?: string;
  rating: number;
  reviewCount: number;
  features: string[];
  specifications: { label: string; value: string }[];
  seo: { title: string; description: string; keywords: string[] };
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  quote: string;
  rating: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
}

export type OrderStatus =
  | "Pending"
  | "Contacted"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number; // effective unit price (discount applied)
  size?: string;
  color?: string;
  quantity: number;
}

export interface AdminOrder {
  id: string;
  customer: string;
  phone: string;
  items: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}
