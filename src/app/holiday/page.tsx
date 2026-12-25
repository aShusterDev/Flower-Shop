import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  getChristmasProducts,
  getNewYearProducts,
  getProductBySlug,
} from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import WinterSnowfall from "@/components/WinterSnowfall";
import { img } from "@/lib/basePath";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Christmas & New Year Special | ${BRAND.name}`,
  description: `Festive Christmas centerpieces featuring our signature red ceramic cottage and luminous winter-white & gold New Year arrangements handcrafted in Calgary by ${BRAND.founder}.`,
};

function PineDivider({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? "#DFC79F" : "#5E6E64";
  const berry = "#8C2626";
  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <span
        className={`h-px w-12 sm:w-20 ${dark ? "bg-champagne/30" : "bg-hairline"}`}
      />
      <svg width="46" height="18" viewBox="0 0 46 18" fill="none">
        <path
          d="M2 9H44"
          stroke={stroke}
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <path
          d="M15 9C12 5 9 4 6 4M15 9C12 13 9 14 6 14M31 9C34 5 37 4 40 4M31 9C34 13 37 14 40 14"
          stroke={stroke}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <circle cx="23" cy="9" r="2.6" fill={berry} />
        <circle cx="19" cy="6.8" r="1.4" fill={berry} fillOpacity="0.85" />
        <circle cx="27" cy="11.2" r="1.4" fill={berry} fillOpacity="0.85" />
      </svg>
      <span
        className={`h-px w-12 sm:w-20 ${dark ? "bg-champagne/30" : "bg-hairline"}`}
      />
    </div>
  );
}

export default function HolidaySpecialPage() {
  const christmasCottage = getProductBySlug("christmas-cottage");
  const christmasItems = getChristmasProducts();
  const newYearItems = getNewYearProducts();

  return (
    <div className="bg-winter-cream">
      {/* 01 / Immersive Nordic Christmas & New Year Hero with Gentle Snowfall */}
      <section className="relative overflow-hidden bg-[#13221A] text-chalk border-b border-champagne/25">
        {/* Warm Candlelight & Berry Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 22% 28%, rgba(140, 38, 38, 0.24), transparent 48%), radial-gradient(circle at 82% 20%, rgba(223, 199, 159, 0.16), transparent 45%)",
          }}
        />
        <WinterSnowfall variant="festive" />

        <div className="relative z-20 max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-champagne/20">
            {/* Left — Festive Editorial Story */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-champagne/20">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-champagne/20">
                  <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-champagne">
                    <span>❄</span>
                    <span>Nordic Winter Edit · Through Jan 15</span>
                  </span>
                  <span className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 bg-berry text-white">
                    Christmas &amp; New Year
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-normal text-white leading-[1.09] tracking-tight mt-7">
                  Evergreen Warmth for Christmas &amp; Candlelight for the New Year
                </h1>

                <p className="text-[13.5px] text-white/82 leading-[1.9] mt-5 max-w-lg">
                  Bring the scent of fresh white pine, western red cedar, cinnamon, and
                  velvety crimson roses to your holiday table—led by our keepsake{" "}
                  <strong className="font-medium text-champagne">
                    Red Ceramic Christmas Cottage
                  </strong>{" "}
                  and glowing winter-white &amp; gold vessels styled for New Year&apos;s
                  Eve hosting.
                </p>
              </div>

              {/* Holiday Highlight Tiles */}
              <div className="mt-8 pt-6 border-t border-champagne/20 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[12px]">
                  <div className="border border-champagne/20 bg-white/[0.04] p-4">
                    <p className="text-[9.5px] tracking-[0.22em] uppercase text-champagne">
                      ✦ Christmas Signature
                    </p>
                    <p className="text-white mt-1.5 leading-relaxed">
                      Red ceramic snowy-roof cottage luminary, evergreens, red roses,
                      peppermint carnations &amp; red cardinal.
                    </p>
                  </div>
                  <div className="border border-champagne/20 bg-white/[0.04] p-4">
                    <p className="text-[9.5px] tracking-[0.22em] uppercase text-champagne">
                      ✦ New Year&apos;s Eve Table
                    </p>
                    <p className="text-white mt-1.5 leading-relaxed">
                      Gold-rimmed ceramics, metallic silver pedestals, snow-white
                      hydrangeas &amp; exotic cymbidium orchids.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {christmasCottage && (
                    <Link
                      href={`/product/${christmasCottage.slug}`}
                      className="px-7 py-3.5 bg-berry text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-berry-dark transition-colors border border-champagne/30"
                    >
                      Order Red Cottage — ${christmasCottage.price}
                    </Link>
                  )}
                  <a
                    href="#new-year-collection"
                    className="px-6 py-3.5 border border-champagne/45 text-champagne text-[11px] tracking-[0.2em] uppercase hover:bg-champagne hover:text-pine transition-colors"
                  >
                    New Year&apos;s Collection ↓
                  </a>
                </div>
              </div>
            </div>

            {/* Right — Glowing Double-Framed Holiday Showcase */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2">
              <Link
                href="/product/christmas-cottage"
                className="group p-6 sm:p-7 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-champagne/20 hover:bg-white/[0.04] transition-colors"
              >
                <div className="p-2 border border-champagne/35 bg-berry/15">
                  <div className="zoom-frame relative aspect-[4/5] w-full bg-pine">
                    <Image
                      src={img("/products/christmas-cottage.jpg")}
                      alt="Christmas Cottage red ceramic house centerpiece"
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="zoom-img object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-berry text-white px-2.5 py-1 text-[9.5px] tracking-[0.2em] uppercase">
                      ✦ Red Cottage
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[9.5px] tracking-[0.2em] uppercase text-champagne">
                      Keepsake Ceramic House
                    </p>
                    <h2 className="font-display text-base text-white mt-0.5">
                      Christmas Cottage
                    </h2>
                  </div>
                  <span className="text-sm text-champagne font-medium tabular-nums">
                    $135
                  </span>
                </div>
              </Link>

              <Link
                href="/product/ivory-burgundy"
                className="group p-6 sm:p-7 flex flex-col justify-between hover:bg-white/[0.04] transition-colors"
              >
                <div className="p-2 border border-champagne/35 bg-champagne/10">
                  <div className="zoom-frame relative aspect-[4/5] w-full bg-pine">
                    <Image
                      src={img("/products/ivory-burgundy.jpg")}
                      alt="Ivory & Burgundy gold-rimmed New Year arrangement"
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="zoom-img object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-champagne text-pine px-2.5 py-1 text-[9.5px] tracking-[0.2em] uppercase font-medium">
                      ✦ New Year&apos;s Edit
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[9.5px] tracking-[0.2em] uppercase text-champagne">
                      Gold-Rimmed Ceramic
                    </p>
                    <h2 className="font-display text-base text-white mt-0.5">
                      Ivory &amp; Burgundy
                    </h2>
                  </div>
                  <span className="text-sm text-champagne font-medium tabular-nums">
                    $130
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cozy "Inside the Red Cottage" Botanical Detail Ribbon */}
      <section className="border-b border-hairline bg-berry text-chalk">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-3.5">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[10px] tracking-[0.22em] uppercase text-white/95 text-center">
            <span>❄ Fresh White Pine, Cedar &amp; Fir</span>
            <span className="opacity-45 hidden sm:inline">·</span>
            <span>Velvety Red Roses &amp; Peppermint Carnations</span>
            <span className="opacity-45 hidden md:inline">·</span>
            <span>Cinnamon Sticks, Cotton Bolls &amp; Red Cardinal</span>
            <span className="opacity-45 hidden lg:inline">·</span>
            <span className="hidden lg:inline">Keepsake Snowy-Roof Red Ceramic Cottage</span>
          </div>
        </div>
      </section>

      {/* Chapter 01 — Christmas Centerpieces & Festive Reds */}
      <section id="christmas-collection" className="py-14 lg:py-20 bg-winter-cream">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[10px] tracking-[0.3em] uppercase text-berry font-medium mb-2">
              01 / Merry Christmas Collection
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-normal text-pine">
              Evergreens, Velvet Reds &amp; The Red Cottage
            </h2>
            <PineDivider />
            <p className="text-[13px] text-sage leading-relaxed mt-3">
              Rich festive crimsons, fresh winter pine, ruby glass, and our signature red
              ceramic cottage luminary—handcrafted to fill your Calgary home with holiday
              warmth.
            </p>
          </div>

          <ProductGrid products={christmasItems} />
        </div>
      </section>

      {/* Chapter 02 — New Year's Eve & Winter Whites */}
      <section
        id="new-year-collection"
        className="cv-auto relative overflow-hidden py-16 lg:py-20 bg-[#17261E] text-chalk border-y border-champagne/25"
      >
        <WinterSnowfall variant="subtle" />
        <div className="relative z-20 max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[10px] tracking-[0.3em] uppercase text-champagne mb-2">
              02 / Happy New Year Collection
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-normal text-white">
              Winter Whites, Gold &amp; Candlelight Orchids
            </h2>
            <PineDivider dark />
            <p className="text-[13px] text-white/75 leading-relaxed mt-3">
              Luminous snow-white hydrangeas, gold-rimmed ceramics, fluted silver
              pedestals, and exotic orchids crafted to welcome the New Year in timeless
              Nordic style.
            </p>
          </div>

          <div className="bg-chalk text-pine p-1 border border-champagne/30">
            <ProductGrid products={newYearItems} />
          </div>
        </div>
      </section>

      {/* Festive Holiday Gifting & Delivery Footer CTA */}
      <section className="py-14 lg:py-16 bg-winter-cream">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="border border-hairline bg-chalk p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <p className="text-[10px] tracking-[0.26em] uppercase text-berry font-medium">
                ❄ Holiday Gifting Across Calgary
              </p>
              <h3 className="font-display text-2xl text-pine font-normal">
                Complimentary Holiday Enclosure Card With Every Order
              </h3>
              <p className="text-[13px] text-sage leading-relaxed max-w-2xl">
                Delivering across Calgary from Mahogany SE (from $10) with free open-hours
                studio pickup. Add your handwritten Christmas or New Year&apos;s greeting
                right at checkout.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/shop"
                className="px-7 py-3.5 bg-pine text-chalk text-[11px] tracking-[0.2em] uppercase hover:bg-pine-hover transition-colors"
              >
                Full Catalog →
              </Link>
              <Link
                href="/cart"
                className="px-6 py-3.5 border border-hairline text-pine text-[11px] tracking-[0.2em] uppercase hover:bg-mist transition-colors"
              >
                View Bag
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
