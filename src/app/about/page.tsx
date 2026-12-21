import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { img } from "@/lib/basePath";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: `About ${BRAND.founder} | ${BRAND.name}`,
  description: `Meet ${BRAND.founder}, founder of ${BRAND.name} in Calgary, Alberta — handcrafted modern botanical arrangements, weddings, and studio pickup.`,
};

export default function AboutPage() {
  return (
    <div className="bg-chalk">
      {/* Split Architectural About Hero */}
      <section className="border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-hairline">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-hairline bg-mist/50">
              <p className="text-[10px] tracking-[0.3em] uppercase text-sage mb-3">
                Meet the Florist · {BRAND.city}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-normal text-pine leading-[1.12] tracking-tight">
                Hello, I&apos;m {BRAND.founder}
              </h1>
              <div className="space-y-4 text-[13.5px] text-sage leading-[1.9] mt-7">
                <p>
                  Welcome to <strong className="font-medium text-pine">{BRAND.name}</strong>.
                  I&apos;m a Calgary-based florist devoted to composing sculptural,
                  fresh-cut floral arrangements that balance architectural clarity with
                  warmth and emotion.
                </p>
                <p>
                  Every bouquet and ceramic arrangement is designed individually by hand
                  using fresh seasonal flowers—from cymbidium orchids, peonies, and garden
                  dahlias to delicate astrantia, veronica, and fragrant eucalyptus.
                </p>
                <p>
                  Whether you&apos;re celebrating a milestone, sending sympathy, styling a
                  wedding, or bringing quiet beauty to your table, every stem is selected
                  and placed with care.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/shop"
                  className="px-7 py-3.5 bg-pine text-chalk text-[11px] tracking-[0.22em] uppercase hover:bg-pine-hover transition-colors"
                >
                  Browse Arrangements
                </Link>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="px-7 py-3.5 border border-hairline bg-chalk text-pine text-[11px] tracking-[0.22em] uppercase hover:bg-mist transition-colors"
                >
                  Email Studio
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 bg-chalk flex items-center">
              <div className="zoom-frame relative aspect-[4/5] w-full bg-mist">
                <Image
                  src={img("/products/spring-anemone.jpg")}
                  alt={`Floral composition by ${BRAND.founder}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="zoom-img object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Services & Open Hours Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="pb-6 mb-8 border-b border-hairline">
            <p className="text-[10px] tracking-[0.28em] uppercase text-sage mb-2">
              How We Work
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-normal text-pine">
              Services, Delivery &amp; Studio Pickup
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-hairline">
            {[
              {
                num: "01",
                title: "Calgary Local Delivery",
                body: `Order before 2:00 PM for same-day delivery across Calgary within studio open hours (${BRAND.hours.weekdayLabel}; ${BRAND.hours.sundayLabel}). Flat $${BRAND.commerce.deliveryFee} delivery, or complimentary on orders over $${BRAND.commerce.freeDeliveryThreshold}.`,
              },
              {
                num: "02",
                title: "Scheduled Studio Pickup",
                body: `Prefer to pick up in person? Select Studio Pickup at checkout and choose any convenient 2-hour window during our open hours. Always complimentary, wrapped and water-packed for travel.`,
              },
              {
                num: "03",
                title: "Bespoke, Weddings & Sympathy",
                body: "From intimate bridal bouquets and ceremony pairs to graceful condolence tributes and custom seasonal vessels, reach out with your palette and date for a tailored proposal.",
              },
            ].map((s) => (
              <div key={s.num} className="p-8 border-r border-b border-hairline bg-chalk">
                <span className="text-[11px] font-mono text-sage tracking-[0.2em]">
                  {s.num}
                </span>
                <h3 className="text-[13px] tracking-[0.16em] uppercase text-pine font-medium mt-3 mb-3">
                  {s.title}
                </h3>
                <p className="text-[13px] text-sage leading-[1.85]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Botanical Sage Identity & Stationary Showcase */}
      <section className="py-16 lg:py-24 bg-mist border-t border-hairline">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-hairline">
            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-sage mb-2">
                Studio Identity
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-normal text-pine">
                Stationery &amp; Enclosure Cards
              </h2>
            </div>
            <p className="text-[12px] text-sage max-w-md">
              Every order arrives with our botanical sage studio card and your personal
              handwritten message.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-hairline bg-chalk p-5">
              <div className="zoom-frame relative aspect-[7/4] w-full border border-hairline">
                <Image
                  src={img("/brand/business-card-front.svg")}
                  alt={`${BRAND.name} Botanical Sage Business Card Front`}
                  fill
                  loading="lazy"
                  className="zoom-img object-contain bg-sage"
                />
              </div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-sage mt-3">
                Front · Botanical Sage Stock (#5E6E64)
              </p>
            </div>
            <div className="border border-hairline bg-chalk p-5">
              <div className="zoom-frame relative aspect-[7/4] w-full border border-hairline">
                <Image
                  src={img("/brand/business-card-back.svg")}
                  alt={`${BRAND.name} Business Card Back`}
                  fill
                  loading="lazy"
                  className="zoom-img object-contain bg-chalk"
                />
              </div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-sage mt-3">
                Back · Architectural Studio Grid &amp; Hours
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
