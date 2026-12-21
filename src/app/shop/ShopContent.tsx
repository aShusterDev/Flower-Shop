"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  categories,
  occasions,
  OccasionSlug,
  getProductsByCategory,
} from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

const INITIAL_PAGE_SIZE = 16;

export default function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const activeOccasion = (searchParams.get("occasion") || "all") as
    | "all"
    | OccasionSlug;
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const updateParams = (nextCategory: string, nextOccasion: string) => {
    setShowAll(false);
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "all") params.set("category", nextCategory);
    if (nextOccasion && nextOccasion !== "all") params.set("occasion", nextOccasion);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const filtered = useMemo(() => {
    let list = getProductsByCategory(activeCategory);

    if (activeOccasion !== "all") {
      list = list.filter((p) => p.occasions.includes(activeOccasion));
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.stems.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (sortBy === "price-low") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-high") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [activeCategory, activeOccasion, searchQuery, sortBy]);

  const isFiltering =
    activeCategory !== "all" ||
    activeOccasion !== "all" ||
    searchQuery.trim().length > 0;
  const visibleProducts =
    isFiltering || showAll ? filtered : filtered.slice(0, INITIAL_PAGE_SIZE);
  const remainingCount = filtered.length - visibleProducts.length;

  const activeCategoryName =
    categories.find((c) => c.slug === activeCategory)?.name || "All Arrangements";
  const activeOccasionName =
    occasions.find((o) => o.slug === activeOccasion)?.name || "";

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-5 lg:px-10 py-8 lg:py-14">
      {/* Clean Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-hairline">
        <div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-1">
            Online Conservatory
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-normal text-pine tracking-tight">
            {activeCategory === "all" && activeOccasion === "all"
              ? "All Arrangements"
              : activeOccasion !== "all" && activeCategory === "all"
              ? `${activeOccasionName} Florals`
              : activeOccasion !== "all"
              ? `${activeCategoryName} · ${activeOccasionName}`
              : activeCategoryName}
          </h1>
        </div>
        <p className="text-[12px] text-sage tabular-nums">
          {filtered.length} {filtered.length === 1 ? "design" : "designs"} · CAD
        </p>
      </div>

      {/* Collection + Quick Occasion Filter (Horizontal Swipe on Mobile, Wrap on Desktop) */}
      <div className="py-4 sm:py-5 space-y-3 border-b border-hairline mb-6">
        <div className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap no-scrollbar pb-0.5">
          <span className="text-[9.5px] tracking-[0.22em] uppercase text-sage mr-1.5 shrink-0">
            Collection
          </span>
          {categories.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateParams(cat.slug, activeOccasion)}
                className={`px-3 py-1.5 text-[10px] sm:text-[10.5px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap no-scrollbar pb-0.5">
          <span className="text-[9.5px] tracking-[0.22em] uppercase text-sage mr-1.5 shrink-0">
            Occasion
          </span>
          {occasions.map((occ) => {
            const active = activeOccasion === occ.slug;
            return (
              <button
                key={occ.slug}
                type="button"
                onClick={() => updateParams(activeCategory, occ.slug)}
                className={`px-3 py-1 text-[10px] sm:text-[10.5px] tracking-[0.12em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-sage text-chalk border-sage"
                    : "bg-mist/50 text-sage border-hairline hover:text-pine hover:bg-mist"
                }`}
              >
                {occ.name}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Row */}
        <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center sm:justify-between pt-1">
          <div className="relative flex-1 max-w-sm">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flowers (orchid, peony, dahlia, rose)..."
              aria-label="Search arrangements by flower or name"
              className="w-full border border-hairline bg-chalk px-3.5 py-2 text-[12px] text-pine placeholder:text-sage/60 focus:outline-none focus:border-pine"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-sage hover:text-pine cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  updateParams("all", "all");
                }}
                className="text-[10.5px] tracking-[0.16em] uppercase text-sage hover:text-pine underline underline-offset-4 cursor-pointer"
              >
                Reset
              </button>
            )}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort arrangements"
              className="text-[11px] tracking-[0.14em] uppercase text-pine border border-hairline px-3.5 py-2 bg-chalk focus:outline-none focus:border-pine cursor-pointer"
            >
              <option value="default">Sort: Studio Curated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {visibleProducts.length === 0 ? (
        <div className="border border-hairline bg-mist/40 py-16 text-center px-6">
          <p className="text-[14px] text-pine mb-2">
            No arrangements matched your current filter combination.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              updateParams("all", "all");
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
                type="button"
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
