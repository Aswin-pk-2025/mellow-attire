import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";

export const metadata: Metadata = {
  title: "Return Policy",
  description: "Mellow Attire's 14-day return and exchange policy.",
  alternates: { canonical: "/return-policy" },
};

export default function ReturnPolicyPage() {
  return (
    <LegalLayout
      title="Return Policy"
      updated="1 July 2026"
      sections={[
        {
          heading: "14-Day Returns",
          body: [
            "We offer a 14-day return window from the date of delivery. Pieces must be unworn, unwashed, and returned with original tags and packaging intact.",
          ],
        },
        {
          heading: "How to Return",
          body: [
            "Initiate a return by messaging our concierge on WhatsApp with your order details. We'll arrange a pickup or share a return address and guide you through each step.",
          ],
        },
        {
          heading: "Refunds",
          body: [
            "Once your return is received and inspected, we'll confirm your refund. Refunds are processed to your original payment method or as store credit, typically within 5–7 business days.",
          ],
        },
        {
          heading: "Exchanges",
          body: [
            "Prefer a different size or colour? We're happy to exchange, subject to availability. Reach out via WhatsApp and we'll take care of it.",
          ],
        },
        {
          heading: "Non-Returnable Items",
          body: [
            "For hygiene reasons, certain accessories and final-sale pieces are not eligible for return. These are clearly marked at checkout.",
          ],
        },
      ]}
    />
  );
}
