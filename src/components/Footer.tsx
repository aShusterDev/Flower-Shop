import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { BRAND } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="bg-mist border-t border-hairline mt-auto">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        {/* Exposed Architectural 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 border-x border-hairline bg-chalk">
          {/* Brand Column */}
          <div className="p-8 lg:p-10 border-b md:border-b-0 md:border-r border-hairline">
            <BrandLogo size="sm" showSubtitle={true} />
            <p className="text-[12px] text-sage leading-[1.85] mt-5">
              Modern architectural floral arrangements handcrafted in Calgary by{" "}
              {BRAND.founder}, blending Scandinavian clarity with seasonal freshness.
            </p>
          </div>

          {/* Shop Column */}
          <div className="p-8 lg:p-10 border-b md:border-b-0 md:border-r border-hairline">
            <h4 className="text-[10px] tracking-[0.24em] uppercase text-pine font-medium mb-5">
              Collections
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/shop", label: "All Arrangements" },
                { href: "/shop?category=signature", label: "Signature Arrangements" },
                { href: "/shop?category=bouquets", label: "Fresh Bouquets" },
                { href: "/shop?category=seasonal", label: "Seasonal" },
                { href: "/shop?category=everyday", label: "Everyday Collection" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12px] text-sage hover:text-pine transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="p-8 lg:p-10 border-b md:border-b-0 md:border-r border-hairline">
            <h4 className="text-[10px] tracking-[0.24em] uppercase text-pine font-medium mb-5">
              Studio Services
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: `About ${BRAND.founder}` },
                { href: "/shop?category=wedding", label: "Weddings & Events" },
                { href: "/shop?category=sympathy", label: "Sympathy & Condolences" },
                { href: "/cart", label: "Delivery & Studio Pickup" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12px] text-sage hover:text-pine transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Hours & Contact */}
          <div className="p-8 lg:p-10">
            <h4 className="text-[10px] tracking-[0.24em] uppercase text-pine font-medium mb-5">
              Calgary Studio &amp; Hours
            </h4>
            <ul className="space-y-2.5 text-[12px] text-sage">
              <li className="text-pine">{BRAND.city}</li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-pine transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="pt-2 text-pine font-medium text-[11px] tracking-[0.12em] uppercase">
                Open Hours (Delivery &amp; Pickup)
              </li>
              <li>{BRAND.hours.weekdayLabel}</li>
              <li>{BRAND.hours.sundayLabel}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-sage">
          <p className="tracking-wide">
            &copy; {new Date().getFullYear()} {BRAND.name}. Handcrafted in Calgary, Alberta.
          </p>
          <p className="text-[10px] tracking-[0.2em] uppercase">
            Prices in CAD · Square Checkout Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
