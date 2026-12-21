import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { CartProvider } from "@/components/CartProvider";
import { BRAND } from "@/lib/brand";
import { img } from "@/lib/basePath";

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.subtitle}`,
  description:
    "Modern architectural floral arrangements handcrafted in Calgary by Nadya. Same-day local delivery and studio pickup available.",
  icons: {
    icon: img("/brand/logo-sage.svg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-chalk text-pine">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </CartProvider>
      </body>
    </html>
  );
}
