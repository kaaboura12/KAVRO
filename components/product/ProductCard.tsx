"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types/product";
import { formatTnd } from "@/lib/currency";
import { useCart } from "@/providers/CartProvider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = () => {
    addItem(product, 1, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article className="h-full bg-surface-container-low border border-outline-variant rounded-sm overflow-hidden flex flex-col justify-between">
      <div>
        <Link
          href={`/products/${product.slug}`}
          className="block relative h-80 bg-surface-container overflow-hidden group"
        >
          <Image
            src={product.images[0]?.src ?? "/images/maglock-studio-hero.png"}
            alt={product.images[0]?.alt ?? product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-200 group-hover:scale-105"
          />
          <span
            role="status"
            className="absolute top-3 start-3 inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container border border-outline text-on-surface rounded-sm uppercase"
          >
            <span className="font-mono text-label-sm">{product.badge}</span>
          </span>
        </Link>

        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface uppercase">
                <Link
                  href={`/products/${product.slug}`}
                  className="hover:text-on-surface-variant transition-colors"
                >
                  {product.name}
                </Link>
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {product.subtitle}
              </p>
            </div>
            <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
              {formatTnd(product.priceTnd)}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant pt-gutter-xs">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <footer className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-outline-variant flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={!product.inStock}
          className={`w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm uppercase transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
            justAdded
              ? "bg-success text-on-success"
              : "bg-primary hover:bg-primary-hover text-on-primary"
          }`}
        >
          {justAdded && <Check className="w-4 h-4" aria-hidden="true" />}
          <span className="font-headline text-label-lg">
            {justAdded ? "ADDED TO BAG" : "QUICK ADD"}
          </span>
        </button>
        <Link
          href={`/products/${product.slug}`}
          className="shrink-0 inline-flex items-center justify-center px-gutter-md py-gutter-sm border border-outline-variant hover:border-on-surface text-on-surface rounded-sm font-label text-label-md uppercase transition-colors"
        >
          VIEW
        </Link>
      </footer>
    </article>
  );
}

