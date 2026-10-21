import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { site } from "@/lib/site";
import "./globals.css";

// One typeface across the site: Raleway, the face of the "BINGIN RETREAT" wordmark
const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Bingin Retreat — Private retreat villa in Bingin, Bali",
    template: "%s — Bingin Retreat",
  },
  description:
    "A 12-bedroom eco-inspired retreat villa a short walk from Bingin Beach, Bali. Private yoga shala, flower-shaped pool, chef service. Up to 24 guests.",
  icons: { icon: "/images/logo.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: ["/images/pool-day.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${raleway.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <ScrollToTop />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
