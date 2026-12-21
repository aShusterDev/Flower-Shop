import { Suspense } from "react";
import type { Metadata } from "next";
import ShopContent from "./ShopContent";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Shop Arrangements | ${BRAND.name}`,
  description: `Browse handcrafted floral arrangements, fresh bouquets, orchid designs, sympathy tributes, and wedding florals by ${BRAND.founder} in Calgary.`,
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-14">
          <p className="text-[10px] tracking-[0.28em] uppercase text-sage mb-2">
            Online Conservatory
          </p>
          <h1 className="font-display text-3xl text-pine font-normal">
            All Arrangements
          </h1>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
