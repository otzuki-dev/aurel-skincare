import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://aurel-paris.com"),
  title: {
    default: "AUREL — Haute Derma-Botanique, Paris",
    template: "%s — AUREL Paris",
  },
  description:
    "Cellular biology and French botanical heritage. AUREL formulates pure clinical skincare with scientifically proven epigenetic longevity.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Link className="skipLink" href="#main">
            Skip to content
          </Link>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
