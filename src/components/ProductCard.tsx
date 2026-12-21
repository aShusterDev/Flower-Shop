"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useState } from "react";
import { Product, categories } from "@/data/products";
import { useCart } from "./CartProvider";

const CATEGORY_MAP = new Map(categories.map((c) => [c.slug, c.name]));

const ProductCard = memo(function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const catLabel = CATEGORY_MAP.get(product.category) || product.category;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, "standard");
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block bg-chalk border-r border-b border-hairline p-3 sm:p-5 transition-colors duration-300 hover:bg-mist/40"
    >
      {/* Clean Photo Plinth with Smooth Hover Zoom In & Out */}
      <div className="zoom-frame relative aspect-square bg-mist">
        <Image
          src={product.image}
          alt={product.name}
          fill
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="zoom-img object-cover"
        />

        {/* Minimal Quick-Add Button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className={`absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-10 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[9.5px] sm:text-[10px] tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
            justAdded
              ? "bg-sage text-chalk opacity-100"
              : "bg-chalk/92 text-pine border border-hairline/80 backdrop-blur-xs opacity-95 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 hover:bg-pine hover:text-chalk hover:border-pine"
          }`}
        >
          {justAdded ? "Added ✓" : "+ Add"}
        </button>
      </div>

      {/* Minimal Gallery Caption */}
      <div className="mt-3 sm:mt-4 flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[9px] sm:text-[9.5px] tracking-[0.18em] uppercase text-sage/85 truncate">
            {catLabel}
          </p>
          <h3 className="text-[13px] sm:text-[14px] font-normal text-pine tracking-wide mt-0.5 truncate">
            {product.name}
          </h3>
        </div>
        <p className="text-[12.5px] sm:text-[13.5px] font-medium text-pine shrink-0 tabular-nums">
          ${product.price}
        </p>
      </div>
    </Link>
  );
});

export default ProductCard;
