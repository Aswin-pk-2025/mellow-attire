import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/lib/types";

interface CartState {
  items: CartLine[];
  couponCode: string | null;
  addItem: (line: CartLine) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  applyCoupon: (code: string) => void;
  clear: () => void;
  subtotal: () => number;
  count: () => number;
}

const sameLine = (a: CartLine, productId: string, size?: string, color?: string) =>
  a.productId === productId && a.size === size && a.color === color;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      addItem: (line) =>
        set((state) => {
          const existing = state.items.find((i) =>
            sameLine(i, line.productId, line.size, line.color),
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                sameLine(i, line.productId, line.size, line.color)
                  ? { ...i, quantity: i.quantity + line.quantity }
                  : i,
              ),
            };
          }
          return { items: [...state.items, line] };
        }),
      removeItem: (productId, size, color) =>
        set((state) => ({
          items: state.items.filter((i) => !sameLine(i, productId, size, color)),
        })),
      updateQuantity: (productId, quantity, size, color) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              sameLine(i, productId, size, color)
                ? { ...i, quantity: Math.max(1, quantity) }
                : i,
            )
            .filter((i) => i.quantity > 0),
        })),
      applyCoupon: (code) => set({ couponCode: code || null }),
      clear: () => set({ items: [], couponCode: null }),
      subtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "mellow-cart" },
  ),
);
