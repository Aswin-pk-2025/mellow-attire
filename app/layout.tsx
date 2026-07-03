import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

// Display / headings — Fredoka (variable weight)
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

// Body / UI — Poppins
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mellow Attire — Wear Beyond Trends",
    template: "%s — Mellow Attire",
  },
  description:
    "Quiet-luxury fashion by Mellow Attire. Timeless, minimalist pieces cut from premium natural fibres. Wear Beyond Trends.",
  keywords: ["Mellow Attire", "quiet luxury", "premium fashion", "linen", "minimalist clothing"],
  openGraph: {
    type: "website",
    title: "Mellow Attire — Wear Beyond Trends",
    description: "Quiet-luxury fashion, made to outlast the season.",
    siteName: "Mellow Attire",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mellow Attire — Wear Beyond Trends",
    description: "Quiet-luxury fashion, made to outlast the season.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fredoka.variable} ${poppins.variable}`}>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
