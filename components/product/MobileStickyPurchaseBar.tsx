"use client";

import type { Product } from "@/types/product";
import { formatTnd } from "@/lib/currency";
import { useCart } from "@/providers/CartProvider";

interface MobileStickyPurchaseBarProps {
  product: Product;
}

export function MobileStickyPurchaseBar({
  product,
}: MobileStickyPurchaseBarProps) {
  const { addItem } = useCart();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
      <div className="min-w-0">
        <p className="font-headline text-label-md text-on-surface uppercase truncate">
          {product.name}
        </p>
        <p className="font-mono text-mono-md text-on-surface-variant tabular-nums">
          {formatTnd(product.priceTnd)}
        </p>
      </div>
      <button
        type="button"
        onClick={() => addItem(product, 1, true)}
        disabled={!product.inStock}
        className="shrink-0 bg-primary hover:bg-primary-hover text-on-primary px-gutter-lg py-gutter-sm rounded-sm font-headline text-label-lg uppercase transition-colors disabled:opacity-50"
      >
        ADD TO BAG
      </button>
    </div>
  );
}

