"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { SIZE_TIERS, SizeTierId, getSizeTier } from "@/lib/brand";
import { useCart } from "./CartProvider";

export default function ProductPurchasePanel({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<SizeTierId>("standard");
  const [added, setAdded] = useState(false);

  const activeTier = getSizeTier(selectedSize);
  const finalPrice = product.price + (product.fixedSize ? 0 : activeTier.delta);

  const handleAdd = () => {
    addToCart(product, product.fixedSize ? "standard" : selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Live Price Display */}
      <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-hairline">
        <h1 className="font-display text-3xl sm:text-4xl font-normal text-pine tracking-tight">
          {product.name}
        </h1>
        <p className="text-2xl font-normal text-pine tabular-nums shrink-0">
          ${finalPrice}.00{" "}
          <span className="text-[11px] tracking-[0.18em] uppercase text-sage">
            CAD
          </span>
        </p>
      </div>

      {/* Size Tier Selector (Standard / Deluxe / Grand) */}
      {!product.fixedSize && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.24em] uppercase text-pine font-medium">
              Select Size
            </span>
            <span className="text-[11.5px] text-sage">{activeTier.note}</span>
          </div>
          <div className="grid grid-cols-3 border border-hairline">
            {SIZE_TIERS.map((tier, idx) => {
              const active = selectedSize === tier.id;
              const tierPrice = product.price + tier.delta;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedSize(tier.id)}
                  className={`py-3 px-3 text-left transition-colors cursor-pointer ${
                    idx > 0 ? "border-l border-hairline" : ""
                  } ${
                    active
                      ? "bg-pine text-chalk"
                      : "bg-chalk text-pine hover:bg-mist"
                  }`}
                >
                  <div className="text-[11px] tracking-[0.16em] uppercase font-medium">
                    {tier.label}
                  </div>
                  <div
                    className={`text-[12px] mt-0.5 tabular-nums ${
                      active ? "text-white/80" : "text-sage"
                    }`}
                  >
                    ${tierPrice}
                    {tier.delta > 0 ? ` (+$${tier.delta})` : ""}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Add to Bag CTA */}
      <button
        type="button"
        onClick={handleAdd}
        className={`w-full py-4 text-[11px] tracking-[0.22em] uppercase font-medium transition-colors duration-200 cursor-pointer ${
          added
            ? "bg-sage text-chalk"
            : "bg-pine text-chalk hover:bg-pine-hover"
        }`}
      >
        {added
          ? `Added ${product.fixedSize ? "" : activeTier.label + " "}to Bag ✓`
          : `Add to Bag — $${finalPrice}.00 CAD`}
      </button>
    </div>
  );
}
