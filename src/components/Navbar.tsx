"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import BrandLogo from "./BrandLogo";
import { BRAND } from "@/lib/brand";

const LEFT_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/holiday", label: "❄ Christmas & New Year", highlight: true },
];

const RIGHT_LINKS = [
  { href: "/shop?category=wedding", label: "Weddings" },
  { href: "/about", label: "About Nadya" },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-chalk border-b border-hairline">
      {/* Festive Nordic Winter Top Utility Strip */}
      <div className="bg-gradient-to-r from-[#13221A] via-[#1C2F24] to-[#13221A] text-chalk px-4 py-2 text-center border-b border-champagne/20">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[10px] tracking-[0.2em] uppercase">
          <Link
            href="/holiday"
            className="text-champagne hover:text-white transition-colors font-medium"
          >
            ❄ Christmas &amp; New Year Special · Red Cottage &amp; Winter Whites →
          </Link>
          <span className="opacity-35 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-white/85">
            Mahogany Delivery from ${BRAND.commerce.startingDeliveryFee}
          </span>
          <span className="opacity-35 hidden md:inline">|</span>
          <span className="hidden md:inline text-white/85">Same-Day Delivery Before 2 PM</span>
        </div>
      </div>

      {/* Main Architectural Hairline Header */}
      <nav className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex items-center justify-between h-[68px] relative">
          {/* Left Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {LEFT_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] tracking-[0.17em] uppercase transition-colors ${
                    link.highlight
                      ? active
                        ? "text-berry font-medium border-b border-berry pb-0.5"
                        : "text-berry font-medium hover:text-pine"
                      : active
                      ? "text-pine font-medium"
                      : "text-sage hover:text-pine"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Centered Brand Mark with Botanical Sage Emblem */}
          <Link
            href="/"
            className="group lg:absolute lg:left-1/2 lg:-translate-x-1/2"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo size="sm" showSubtitle={true} />
          </Link>

          {/* Right Navigation + Bag */}
          <div className="flex items-center gap-2 sm:gap-6 shrink-0">
            <div className="hidden lg:flex items-center gap-6">
              {RIGHT_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[11px] tracking-[0.17em] uppercase transition-colors ${
                      active ? "text-pine font-medium" : "text-sage hover:text-pine"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <Link
              href="/cart"
              className="flex items-center gap-1.5 sm:gap-2 border border-hairline px-2.5 sm:px-3.5 py-2 text-[11px] tracking-[0.18em] uppercase text-pine hover:bg-mist transition-colors"
              aria-label="Shopping bag"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.35}
                stroke="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                />
              </svg>
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 bg-pine text-chalk text-[10px] font-medium">
                {totalItems}
              </span>
            </Link>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 border border-hairline text-pine hover:bg-mist transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-hairline py-6 space-y-4">
            {[
              { href: "/", label: "Home" },
              { href: "/holiday", label: "❄ Christmas & New Year Special", highlight: true },
              { href: "/shop", label: "Shop All Arrangements" },
              { href: "/shop?category=signature", label: "Signature Collection" },
              { href: "/shop?category=wedding", label: "Weddings & Events" },
              { href: "/about", label: "About Nadya" },
              { href: "/cart", label: `Bag & Checkout (${totalItems})` },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-[12px] tracking-[0.18em] uppercase transition-colors py-1 ${
                  item.highlight
                    ? "text-[#8C2D2D] font-medium"
                    : "text-pine hover:text-sage"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
