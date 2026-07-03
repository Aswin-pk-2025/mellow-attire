import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms governing your use of the Mellow Attire website and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="1 July 2026"
      sections={[
        {
          heading: "Acceptance of Terms",
          body: [
            "By accessing and using the Mellow Attire website, you agree to these Terms & Conditions. If you do not agree, please refrain from using our services.",
          ],
        },
        {
          heading: "Orders",
          body: [
            "Orders are placed by sharing your selection with us via WhatsApp. All orders are subject to availability and confirmation. Prices are listed in Indian Rupees and are inclusive of applicable taxes unless stated otherwise.",
          ],
        },
        {
          heading: "Pricing & Availability",
          body: [
            "We reserve the right to update prices and product availability at any time. In the rare event of a pricing error, we will contact you before processing your order.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            "All content on this site — imagery, text, and the Mellow Attire mark — is our property and may not be reproduced without written permission.",
          ],
        },
        {
          heading: "Limitation of Liability",
          body: [
            "Mellow Attire is not liable for indirect or consequential losses arising from the use of our website or products, to the extent permitted by law.",
          ],
        },
      ]}
    />
  );
}
