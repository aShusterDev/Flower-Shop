import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts, getBestsellers, categories } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import WinterSnowfall from "@/components/WinterSnowfall";
import { img } from "@/lib/basePath";
import { BRAND } from "@/lib/brand";

const categoryImages: Record<string, string> = {
  signature: img("/products/orchid-elegance.jpg"),
  bouquets: img("/products/dahlia-dream.jpg"),
  everyday: img("/products/butterfly-rose-box.jpg"),
  sympathy: img("/products/pure-grace.jpg"),
  seasonal: img("/products/christmas-cottage.jpg"),
  wedding: img("/products/classic-bridal.jpg"),
};

export default function Home() {
  const featured = getFeaturedProducts();
  const bestsellers = getBestsellers();

  return (
    <div className="bg-chalk">
      {/* 01 / Architectural Bento Hero Grid */}
      <section className="border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-hairline">
            {/* Primary 8-Column Hero Feature */}
            <div className="group zoom-frame lg:col-span-8 relative min-h-[500px] lg:min-h-[600px] flex flex-col justify-between p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-hairline bg-pine">
              <Image
                src={img("/products/peach-pink-posy.jpg")}
                alt={`Handcrafted seasonal arrangement by ${BRAND.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="zoom-img object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#192820]/80 via-[#192820]/25 to-[#192820]/15 pointer-events-none" />
              <WinterSnowfall variant="subtle" />

              <div className="relative z-20 flex items-center justify-between gap-4">
                <span className="text-[10px] tracking-[0.28em] uppercase text-white/80">
                  01 / {BRAND.tagline}
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 border border-white/30 bg-[#192820]/40 text-white">
                  Same-Day Delivery
                </span>
              </div>

              <div className="relative max-w-xl pt-20">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.08] tracking-tight">
                  Modern Botanical Arrangements, Crafted by Hand
                </h1>
                <p className="text-[13.5px] text-white/80 leading-relaxed mt-4 max-w-md">
                  Seasonal florals composed individually by {BRAND.founder} for Calgary
                  delivery and open-hours studio pickup.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/shop"
                    className="px-7 py-3 bg-chalk text-pine text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-mist transition-colors"
                  >
                    Shop All Florals
                  </Link>
                  <Link
                    href="/shop?category=signature"
                    className="px-7 py-3 border border-white/40 text-white text-[11px] tracking-[0.22em] uppercase hover:bg-white/10 transition-colors"
                  >
                    Signature Series
                  </Link>
                </div>
              </div>
            </div>

            {/* Right 4-Column Stacked Feature Tiles */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
              <Link
                href="/shop?category=signature"
                className="group flex flex-col justify-between p-6 bg-mist/60 border-b sm:border-b-0 sm:border-r lg:border-r-0 lg:border-b border-hairline hover:bg-mist transition-colors"
              >
                <div className="zoom-frame relative aspect-[16/10] w-full bg-chalk">
                  <Image
                    src={img("/products/ivory-burgundy.jpg")}
                    alt="Signature Arrangements"
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="zoom-img object-cover"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[9.5px] tracking-[0.22em] uppercase text-sage">
                      02 / Curated Vessels
                    </p>
                    <h2 className="font-display text-[17px] text-pine mt-0.5">
                      Signature Arrangements
                    </h2>
                  </div>
                  <span className="text-pine text-sm transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>

              <Link
                href="/shop?category=bouquets"
                className="group flex flex-col justify-between p-6 bg-chalk hover:bg-mist/40 transition-colors"
              >
                <div className="zoom-frame relative aspect-[16/10] w-full bg-mist">
                  <Image
                    src={img("/products/wildflower-garden.jpg")}
                    alt="Fresh Seasonal Bouquets"
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="zoom-img object-cover"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[9.5px] tracking-[0.22em] uppercase text-sage">
                      03 / Hand-Tied Stems
                    </p>
                    <h2 className="font-display text-[17px] text-pine mt-0.5">
                      Fresh Seasonal Bouquets
                    </h2>
                  </div>
                  <span className="text-pine text-sm transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Studio Highlights Bar */}
      <section className="border-b border-hairline bg-mist/40">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-x border-hairline bg-chalk text-center sm:text-left">
            {[
              { label: "Same-Day Delivery", sub: "Order before 2:00 PM" },
              { label: "Mahogany Pickup", sub: "Free during open hours" },
              {
                label: `Calgary Delivery from $${BRAND.commerce.startingDeliveryFee}`,
                sub: "Mahogany SE $10 · South $15 · North $22",
              },
              { label: `Handcrafted by ${BRAND.founder}`, sub: "Complimentary card note" },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`px-5 py-4 ${
                  idx < 3 ? "border-b lg:border-b-0 lg:border-r border-hairline" : ""
                } ${idx % 2 === 0 ? "border-r lg:border-r border-hairline" : ""}`}
              >
                <p className="text-[11px] tracking-[0.14em] uppercase text-pine font-medium">
                  {item.label}
                </p>
                <p className="text-[11.5px] text-sage mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Christmas & New Year Special — Festive Evergreen & Candlelight Band */}
      <section className="relative overflow-hidden bg-[#13221A] text-chalk border-b border-champagne/25">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 18% 50%, rgba(140, 38, 38, 0.22), transparent 50%), radial-gradient(circle at 86% 35%, rgba(223, 199, 159, 0.14), transparent 45%)",
          }}
        />
        <WinterSnowfall variant="subtle" />

        <div className="relative z-20 max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-champagne/20">
            {/* Editorial Intro */}
            <div className="lg:col-span-4 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-champagne/20">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-berry text-white text-[9.5px] tracking-[0.22em] uppercase mb-4">
                  <span>❄</span>
                  <span>Holiday Special · Through Jan 15</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-normal text-white leading-[1.15]">
                  Christmas Warmth &amp; New Year&apos;s Table
                </h2>
                <p className="text-[13px] text-white/80 leading-[1.85] mt-4">
                  Fresh pine, cedar, cinnamon, and our keepsake red ceramic cottage for
                  Christmas—paired with winter-white &amp; gold-rimmed arrangements
                  styled for New Year&apos;s Eve hosting.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/holiday"
                  className="px-6 py-3 bg-champagne text-pine text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-chalk transition-colors"
                >
                  Shop Holiday Edit →
                </Link>
              </div>
            </div>

            {/* Card 1 — Christmas Cottage (Red House) */}
            <Link
              href="/product/christmas-cottage"
              className="group lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-champagne/20 hover:bg-white/[0.04] transition-colors"
            >
              <div className="p-1.5 border border-champagne/30 bg-berry/15">
                <div className="zoom-frame relative aspect-[4/3] w-full bg-pine">
                  <Image
                    src={img("/products/christmas-cottage.jpg")}
                    alt="Christmas Cottage red ceramic house arrangement"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="zoom-img object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-berry text-white px-2.5 py-1 text-[9.5px] tracking-[0.18em] uppercase">
                    ✦ Red Cottage Feature
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <p className="text-[9.5px] tracking-[0.2em] uppercase text-champagne">
                    Red Ceramic House · Evergreens &amp; Roses
                  </p>
                  <h3 className="font-display text-[17px] text-white mt-0.5">
                    Christmas Cottage
                  </h3>
                </div>
                <span className="text-[13px] text-champagne font-medium tabular-nums shrink-0">
                  $135 →
                </span>
              </div>
            </Link>

            {/* Card 2 — New Year's Eve Collection */}
            <Link
              href="/holiday#new-year-collection"
              className="group lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between hover:bg-white/[0.04] transition-colors"
            >
              <div className="p-1.5 border border-champagne/30 bg-champagne/10">
                <div className="zoom-frame relative aspect-[4/3] w-full bg-pine">
                  <Image
                    src={img("/products/green-orchid-luxe.jpg")}
                    alt="New Year gold-rimmed orchid and winter white arrangement"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="zoom-img object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-champagne text-pine px-2.5 py-1 text-[9.5px] tracking-[0.18em] uppercase font-medium">
                    ✦ New Year&apos;s Edit
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <p className="text-[9.5px] tracking-[0.2em] uppercase text-champagne">
                    Gold-Rimmed Vessels · Winter Whites
                  </p>
                  <h3 className="font-display text-[17px] text-white mt-0.5">
                    New Year&apos;s Table Collection
                  </h3>
                </div>
                <span className="text-[13px] text-champagne font-medium shrink-0">
                  Explore →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Arrivals */}
      <section className="cv-auto py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between gap-4 pb-5 mb-7 border-b border-hairline">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-1.5">
                Curated Selection
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-normal text-pine">
                Featured Arrangements
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-[11px] tracking-[0.18em] uppercase text-pine border border-hairline px-4 py-2 hover:bg-mist transition-colors shrink-0"
            >
              View All →
            </Link>
          </div>

          <ProductGrid products={featured} />
        </div>
      </section>

      {/* Shop by Occasion — 6-Cell Architectural Grid */}
      <section className="cv-auto py-16 lg:py-20 bg-mist/60 border-y border-hairline">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between gap-4 pb-5 mb-7 border-b border-hairline">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-1.5">
                Collections
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-normal text-pine">
                Shop by Occasion
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline bg-chalk">
            {categories
              .filter((c) => c.slug !== "all")
              .map((category, idx) => (
                <Link
                  key={category.slug}
                  href={`/shop?category=${category.slug}`}
                  className="group p-4 sm:p-5 border-r border-b border-hairline hover:bg-mist/40 transition-colors"
                >
                  <div className="zoom-frame relative aspect-[4/3] bg-mist">
                    <Image
                      src={categoryImages[category.slug] || img("/products/ruby-romance.jpg")}
                      alt={category.name}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="zoom-img object-cover"
                    />
                  </div>
                  <div className="mt-3.5 flex items-center justify-between">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[10px] font-mono text-sage">0{idx + 1}</span>
                      <h3 className="text-[12.5px] tracking-[0.14em] uppercase text-pine font-medium">
                        {category.name}
                      </h3>
                    </div>
                    <span className="text-sage group-hover:text-pine transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Studio Bestsellers */}
      <section className="cv-auto py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between gap-4 pb-5 mb-7 border-b border-hairline">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-1.5">
                Most Requested
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-normal text-pine">
                Studio Bestsellers
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-[11px] tracking-[0.18em] uppercase text-pine border border-hairline px-4 py-2 hover:bg-mist transition-colors shrink-0"
            >
              Explore All →
            </Link>
          </div>

          <ProductGrid products={bestsellers} />
        </div>
      </section>

      {/* Bespoke & Botanical Sage Split */}
      <section className="cv-auto border-t border-hairline bg-sage text-chalk">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-white/20">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/20">
              <p className="text-[10px] tracking-[0.3em] uppercase text-mist-deep mb-3">
                Bespoke Floral Design
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white leading-[1.15]">
                Custom Arrangements for Weddings &amp; Milestones
              </h2>
              <p className="text-[13.5px] text-white/85 leading-[1.85] mt-4 max-w-md">
                Have a colour palette or favourite flower in mind? Work directly with{" "}
                {BRAND.founder} to compose something tailored to your occasion.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="px-7 py-3 bg-chalk text-pine text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-mist transition-colors"
                >
                  Meet {BRAND.founder}
                </Link>
                <Link
                  href="/shop?category=wedding"
                  className="px-7 py-3 border border-white/40 text-white text-[11px] tracking-[0.22em] uppercase hover:bg-white/10 transition-colors"
                >
                  Wedding Florals
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 p-6 sm:p-9 bg-pine/15">
              <div className="zoom-frame relative aspect-[4/3] w-full border border-white/20">
                <Image
                  src={img("/products/orchid-twins.jpg")}
                  alt="Bespoke orchid floral design"
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="zoom-img object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
