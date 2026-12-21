"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Product, categories } from "@/data/products";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const catLabel =
    categories.find((c) => c.slug === product.category)?.name || product.category;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block bg-chalk border-r border-b border-hairline p-4 sm:p-5 transition-colors duration-300 hover:bg-mist/40"
    >
      {/* Clean Photo Plinth with Silky Smooth Hover Zoom In & Out */}
      <div className="zoom-frame relative aspect-square bg-mist">
        <Image
          src={product.image}
          alt={product.name}
          fill
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="zoom-img object-cover"
        />

        {/* Minimal Quick-Add Button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className={`absolute bottom-3 right-3 z-10 px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer ${
            justAdded
              ? "bg-sage text-chalk opacity-100"
              : "bg-chalk/92 text-pine border border-hairline/80 backdrop-blur-xs opacity-95 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 hover:bg-pine hover:text-chalk hover:border-pine"
          }`}
        >
          {justAdded ? "Added ✓" : "+ Add"}
        </button>
      </div>

      {/* Minimal Gallery Caption */}
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9.5px] tracking-[0.2em] uppercase text-sage/85 truncate">
            {catLabel}
          </p>
          <h3 className="text-[14px] font-normal text-pine tracking-wide mt-0.5 truncate">
            {product.name}
          </h3>
        </div>
        <p className="text-[13.5px] font-medium text-pine shrink-0 tabular-nums">
          ${product.price}
        </p>
      </div>
    </Link>
  );
}
