import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Mellow Attire collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="1 July 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "We collect the details you provide when you place an order or contact us — your name, email, mobile number, and shipping address — along with basic usage data to improve your experience.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "Your information is used solely to process and confirm orders, respond to enquiries, and, where you've opted in, share news about new collections. Orders are confirmed over WhatsApp using the details you provide at checkout.",
          ],
        },
        {
          heading: "Data Sharing",
          body: [
            "We do not sell your data. We share information only with trusted partners necessary to fulfil your order, such as delivery providers.",
          ],
        },
        {
          heading: "Your Rights",
          body: [
            "You may request access to, correction of, or deletion of your personal data at any time by writing to care@mellowattire.com.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "We use minimal cookies to remember your cart, wishlist, and theme preference. You can clear these at any time from your browser.",
          ],
        },
      ]}
    />
  );
}
