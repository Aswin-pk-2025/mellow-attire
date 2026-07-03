import type { CartLine, CustomerInfo } from "./types";
import { formatPrice } from "./utils";

const BUSINESS_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";

/**
 * Build a professional WhatsApp order message and return the wa.me deep link.
 * Designed so a real payment gateway can be swapped in later without touching callers.
 */
export function buildWhatsAppOrderLink(
  lines: CartLine[],
  customer: CustomerInfo,
): string {
  const productBlocks = lines
    .map((l, i) => {
      const parts = [
        `${lines.length > 1 ? `${i + 1}. ` : ""}Product: ${l.name}`,
        l.color ? `Color: ${l.color}` : null,
        l.size ? `Size: ${l.size}` : null,
        `Quantity: ${l.quantity}`,
        `Price: ${formatPrice(l.price * l.quantity)}`,
      ].filter(Boolean);
      return parts.join("\n");
    })
    .join("\n\n");

  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  const message = [
    "Hello Mellow Attire,",
    "",
    "I would like to order the following:",
    "",
    productBlocks,
    "",
    `Order Total: ${formatPrice(total)}`,
    "",
    `Customer Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Email: ${customer.email}`,
    `Address: ${customer.address}`,
    "",
    "Please confirm availability and order details.",
  ].join("\n");

  return `https://wa.me/${BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
}
