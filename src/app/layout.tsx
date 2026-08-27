import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";
import { siteConfig } from "@/config/site";
import { Analytics } from "@vercel/analytics/next";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Sreedha - Royal Indian Haute Parfumerie | Kannauj, Mysore & Assam",
  description:
    "Discover Sreedha's royal Indian artisanal luxury fragrances. Pure Kannauj Damask Rose, aged Assam Oud, and Mysore Sandalwood with instant WhatsApp checkout and free Pan-India express delivery.",
  keywords: [
    "Sreedha Fragrances",
    "Indian Luxury Perfume",
    "Kannauj Rose Attar",
    "Mysore Sandalwood Perfume",
    "Assam Oud",
    "Madurai Mogra",
    "Indian Haute Parfumerie",
    "WhatsApp Checkout India",
    "Luxury Perfume India",
  ],
  openGraph: {
    title: "Sreedha - Royal Indian Haute Parfumerie",
    description:
      "Artisanal luxury fragrances distilled from pure Mysore Sandalwood, Kannauj Roses, and Assam Oud.",
    url: siteConfig.url,
    siteName: "Sreedha Fragrances India",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sreedha - Royal Indian Haute Parfumerie",
    description:
      "Artisanal luxury fragrances distilled from pure Mysore Sandalwood, Kannauj Roses, and Assam Oud.",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-surface text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  );
}
