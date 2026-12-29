"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { PRODUCT_CATEGORIES } from "@/data/products";
import type { Product, ProductCategory } from "@/types/product";

type SortOption = "featured" | "price-asc" | "newest";

interface ShopCatalogClientProps {
  products: Product[];
}

export function ShopCatalogClient({ products }: ShopCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    const copy = [...base];
    if (sortBy === "price-asc") {
      copy.sort((a, b) => (a.priceTnd ?? Infinity) - (b.priceTnd ?? Infinity));
    } else if (sortBy === "newest") {
      copy.sort((a, b) => b.releaseOrder - a.releaseOrder);
    } else {
      copy.sort((a, b) => a.releaseOrder - b.releaseOrder);
    }
    return copy;
  }, [products, selectedCategory, sortBy]);

  return (
    <>
      {/* Editorial Collection Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">
              KAVRO COLLECTION · DROP 01
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface uppercase">
              PERFORMANCE GEAR
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Purpose-built training essentials engineered for strength, hygiene,
              and organization. Starting with our flagship release: KAVRO
              MAGLOCK.
            </p>
          </div>
          <div className="font-mono text-label-sm text-on-surface-variant uppercase tabular-nums">
            {filteredProducts.length} AVAILABLE PRODUCT
            {filteredProducts.length === 1 ? "" : "S"}
          </div>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <section className="bg-surface border-b border-outline-variant py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter products by category"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const count =
                category.id === "all"
                  ? products.length
                  : products.filter((p) => p.category === category.id).length;
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={isActive}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md uppercase transition-colors ${
                    isActive
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {category.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-sm">
            <label
              htmlFor="sort-select"
              className="font-mono text-label-sm text-on-surface-variant uppercase"
            >
              SORT:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-surface-container-low border border-outline-variant text-on-surface rounded-sm font-body text-body-sm px-gutter-md py-gutter-xs focus:border-on-surface focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="newest">Newest Drop</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Future Expansion Placeholder Slot (No fake products invented) */}
          <article className="h-full bg-surface-container-low/40 border border-dashed border-outline-variant rounded-sm p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md min-h-[420px]">
            <Compass
              className="w-9 h-9 text-on-surface-variant"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h3 className="font-headline text-title-lg text-on-surface uppercase">
              FUTURE RELEASES
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
              KAVRO is expanding its performance accessories lineup. Join the
              newsletter for early access to upcoming drops.
            </p>
            <Link
              href="/#newsletter"
              className="font-label text-label-md text-on-surface uppercase border-b border-primary pb-1 hover:text-on-surface-variant transition-colors"
            >
              STAY UPDATED
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}

