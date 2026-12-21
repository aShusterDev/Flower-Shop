"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, getProductsByCategory } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

const INITIAL_PAGE_SIZE = 16;

export default function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const selectCategory = (slug: string) => {
    setShowAll(false);
    router.replace(slug === "all" ? "/shop" : `/shop?category=${slug}`, {
      scroll: false,
    });
  };

  let filtered = getProductsByCategory(activeCategory);

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stems.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (sortBy === "price-low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  const isFiltering = activeCategory !== "all" || searchQuery.trim().length > 0;
  const visibleProducts =
    isFiltering || showAll ? filtered : filtered.slice(0, INITIAL_PAGE_SIZE);
  const remainingCount = filtered.length - visibleProducts.length;

  return (
    <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-10 lg:py-14">
      {/* Clean Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-hairline">
        <div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-1.5">
            Online Conservatory
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-normal text-pine tracking-tight">
            {activeCategory === "all"
              ? "All Arrangements"
              : categories.find((c) => c.slug === activeCategory)?.name || "Shop"}
          </h1>
        </div>
        <p className="text-[12px] text-sage tabular-nums">
          {filtered.length} {filtered.length === 1 ? "design" : "designs"} · CAD
        </p>
      </div>

      {/* Compact Filter, Search & Sort Row */}
      <div className="py-5 space-y-3.5 border-b border-hairline mb-7">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => selectCategory(cat.slug)}
                className={`px-3.5 py-1.5 text-[10.5px] tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? "bg-pine text-chalk border-pine"
                    : "bg-chalk text-sage border-hairline hover:text-pine hover:bg-mist"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flowers (orchid, peony, dahlia, rose)..."
              className="w-full border border-hairline bg-chalk px-3.5 py-2 text-[12px] text-pine placeholder:text-sage/60 focus:outline-none focus:border-pine"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-sage hover:text-pine cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-[11px] tracking-[0.14em] uppercase text-pine border border-hairline px-3.5 py-2 bg-chalk focus:outline-none focus:border-pine cursor-pointer"
          >
            <option value="default">Sort: Studio Curated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {visibleProducts.length === 0 ? (
        <div className="border border-hairline bg-mist/40 py-16 text-center px-6">
          <p className="text-[14px] text-pine mb-2">
            No arrangements matched &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              selectCategory("all");
            }}
            className="mt-3 px-6 py-2.5 bg-pine text-chalk text-[11px] tracking-[0.2em] uppercase cursor-pointer"
          >
            Show All Arrangements
          </button>
        </div>
      ) : (
        <>
          <ProductGrid products={visibleProducts} />

          {remainingCount > 0 && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowAll(true)}
                className="px-8 py-3.5 border border-hairline bg-chalk text-pine text-[11px] tracking-[0.2em] uppercase hover:bg-pine hover:text-chalk hover:border-pine transition-colors cursor-pointer"
              >
                Load Remaining {remainingCount} Arrangements
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
