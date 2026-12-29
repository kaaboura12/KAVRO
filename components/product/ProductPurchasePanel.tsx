"use client";

import { useRouter } from "next/navigation";
import { Banknote, Check, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types/product";
import { formatTnd } from "@/lib/currency";
import { TUNISIA_DELIVERY_FEE_TND } from "@/data/products";
import { useCart } from "@/providers/CartProvider";

interface ProductPurchasePanelProps {
  product: Product;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () =>
    setQuantity((prev) => Math.min(product.maxOrderQty, prev + 1));

  const handleAddToBag = () => {
    addItem(product, quantity, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, false);
    router.push("/checkout");
  };

  return (
    <div className="lg:col-span-5 flex flex-col gap-gutter-lg bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg lg:p-gutter-xl">
      <div className="flex flex-col gap-gutter-xs">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span
            role="status"
            className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm uppercase ${
              product.inStock
                ? "bg-success text-on-success"
                : "bg-surface-container-high text-on-surface-variant"
            }`}
          >
            <span className="font-mono text-label-sm">
              {product.inStock ? "IN STOCK" : "OUT OF STOCK"}
            </span>
          </span>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            {product.batchLabel}
          </span>
        </div>

        <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase mt-gutter-sm">
          {product.name}
        </h1>
        <p className="font-headline text-label-lg text-on-surface-variant uppercase tracking-wider">
          {product.subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-baseline gap-gutter-md border-y border-outline-variant py-gutter-md">
        <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
          {formatTnd(product.priceTnd)}
        </span>
        <span className="font-body text-body-sm text-on-surface-variant">
          VAT included · Cash on Delivery available
        </span>
      </div>

      <p className="font-body text-body-md text-on-surface-variant text-pretty">
        {product.fullDescription}
      </p>

      {/* Colorway Display */}
      <div className="flex items-center justify-between border border-outline-variant bg-surface rounded-sm px-gutter-md py-gutter-sm">
        <span className="font-label text-label-md text-on-surface-variant uppercase">
          COLORWAY
        </span>
        <span className="inline-flex items-center gap-gutter-sm font-mono text-label-sm text-on-surface">
          <span
            className="w-3.5 h-3.5 rounded-sm border border-outline"
            style={{ backgroundColor: product.colorHex }}
            aria-hidden="true"
          />
          {product.colorName}
        </span>
      </div>

      {/* Quantity & CTAs */}
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-md text-on-surface uppercase">
            QUANTITY
          </span>
          <div className="inline-flex items-center border border-outline-variant rounded-sm bg-surface">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="w-11 h-11 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high disabled:opacity-40"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="w-12 text-center font-mono text-mono-md text-on-surface tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= product.maxOrderQty}
              aria-label="Increase quantity"
              className="w-11 h-11 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high disabled:opacity-40"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToBag}
          disabled={!product.inStock}
          className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors disabled:opacity-50 ${
            justAdded
              ? "bg-success text-on-success"
              : "bg-primary hover:bg-primary-hover text-on-primary"
          }`}
        >
          {justAdded ? (
            <Check className="w-[18px] h-[18px]" aria-hidden="true" />
          ) : (
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
          )}
          <span className="font-headline text-label-lg">
            {justAdded ? "ADDED TO BAG" : "ADD TO BAG"}
          </span>
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          disabled={!product.inStock}
          className="w-full inline-flex items-center justify-center bg-transparent border border-on-surface hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors disabled:opacity-50"
        >
          <span className="font-headline text-label-lg">
            BUY NOW (CASH ON DELIVERY)
          </span>
        </button>
      </div>

      {/* Delivery & Payment Trust Block */}
      <div className="bg-surface border border-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <Truck
            className="w-4 h-4 text-on-surface shrink-0"
            aria-hidden="true"
          />
          <span className="font-body text-body-sm text-on-surface">
            Delivery across all 24 governorates in Tunisia (
            {formatTnd(TUNISIA_DELIVERY_FEE_TND)} fee)
          </span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <Banknote
            className="w-4 h-4 text-on-surface shrink-0"
            aria-hidden="true"
          />
          <span className="font-body text-body-sm text-on-surface">
            Pay Cash on Delivery (COD) or via Bank Card
          </span>
        </div>
      </div>
    </div>
  );
}

