import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Delivery timelines, charges, and coverage for Mellow Attire orders.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalLayout
      title="Shipping Policy"
      updated="1 July 2026"
      sections={[
        {
          heading: "Processing Time",
          body: [
            "Orders are confirmed via WhatsApp and dispatched within 2–4 business days. You'll receive tracking details as soon as your parcel is on its way.",
          ],
        },
        {
          heading: "Delivery Timelines",
          body: [
            "We deliver across India, typically within 3–7 business days depending on your location. Remote pin codes may take slightly longer.",
          ],
        },
        {
          heading: "Shipping Charges",
          body: [
            "Enjoy complimentary shipping on all orders over ₹4,999. A flat fee of ₹199 applies to orders below this amount.",
          ],
        },
        {
          heading: "Packaging",
          body: [
            "Every order is wrapped with care in recyclable packaging, ready to arrive as beautifully as it was made.",
          ],
        },
        {
          heading: "International Shipping",
          body: [
            "International delivery is coming soon. In the meantime, reach out via WhatsApp for bespoke arrangements.",
          ],
        },
      ]}
    />
  );
}
