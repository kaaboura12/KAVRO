"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useCart } from "@/providers/CartProvider";
import { formatTnd } from "@/lib/currency";

export function CartClient() {
  const {
    items,
    discountCode,
    updateQuantity,
    removeItem,
    setDiscountCode,
    getSubtotalTnd,
    getDeliveryFeeTnd,
    getTotalTnd,
  } = useCart();

  const [codeInput, setCodeInput] = useState(discountCode);
  const [codeMessage, setCodeMessage] = useState<string | null>(null);

  const handleApplyDiscount = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = codeInput.trim().toUpperCase();
    if (!normalized) {
      setCodeMessage("Enter a code before applying.");
      return;
    }
    setDiscountCode(normalized);
    setCodeMessage(
      `Code "${normalized}" saved. Discount validation requires backend checkout integration.`,
    );
  };

  if (items.length === 0) {
    return (
      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-section-sm text-center flex flex-col items-center gap-gutter-md max-w-xl mx-auto">
        <ShoppingBag
          className="w-12 h-12 text-on-surface-variant"
          aria-hidden="true"
        />
        <h2 className="font-headline text-headline-md text-on-surface uppercase">
          YOUR BAG IS EMPTY
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Discover KAVRO MAGLOCK — the magnetic performance towel engineered for
          every rep.
        </p>
        <Link
          href="/products/kavro-maglock"
          className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
        >
          <span className="font-headline text-label-lg">
            SHOP KAVRO MAGLOCK
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Items List */}
      <div className="lg:col-span-8 flex flex-col gap-gutter-md">
        {items.map((item) => (
          <article
            key={item.productId}
            className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex flex-col sm:flex-row gap-gutter-lg items-start sm:items-center justify-between"
          >
            <div className="flex items-center gap-gutter-lg min-w-0">
              <Link
                href={`/products/${item.slug}`}
                className="relative w-24 h-24 shrink-0 rounded-sm border border-outline-variant overflow-hidden bg-surface-container"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-title-lg text-on-surface uppercase">
                  <Link
                    href={`/products/${item.slug}`}
                    className="hover:text-on-surface-variant transition-colors"
                  >
                    {item.name}
                  </Link>
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.colorName} · {item.subtitle}
                </p>
                <p className="font-mono text-mono-md text-on-surface tabular-nums">
                  {formatTnd(item.priceTnd)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between w-full sm:w-auto gap-gutter-lg">
              <div className="inline-flex items-center border border-outline-variant rounded-sm bg-surface">
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity - 1)
                  }
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="w-10 h-10 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-mono text-mono-md text-on-surface tabular-nums">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity + 1)
                  }
                  aria-label={`Increase quantity of ${item.name}`}
                  className="w-10 h-10 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => removeItem(item.productId)}
                aria-label={`Remove ${item.name}`}
                className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase py-2"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>REMOVE</span>
              </button>
            </div>
          </article>
        ))}

        <Link
          href="/shop"
          className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase mt-gutter-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>CONTINUE SHOPPING</span>
        </Link>
      </div>

      {/* Order Summary */}
      <aside className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-title-lg text-on-surface uppercase border-b border-outline-variant pb-gutter-md">
          ORDER SUMMARY
        </h2>

        {/* Discount Code */}
        <form
          className="flex flex-col gap-gutter-xs"
          onSubmit={handleApplyDiscount}
        >
          <div className="flex gap-gutter-xs">
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Discount code (optional)"
              aria-label="Discount code"
              className="w-full min-w-0 bg-surface-container-low border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-sm"
            />
            <button
              type="submit"
              className="bg-surface-container-high hover:bg-outline text-on-surface px-gutter-md py-gutter-sm rounded-sm font-label text-label-md uppercase shrink-0 transition-colors"
            >
              APPLY
            </button>
          </div>
          {codeMessage && (
            <p className="font-body text-body-sm text-on-surface-variant">
              {codeMessage}
            </p>
          )}
        </form>

        <div className="flex flex-col gap-gutter-sm border-y border-outline-variant py-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">
              Subtotal
            </span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              {formatTnd(getSubtotalTnd())}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">
              Delivery (Tunisia)
            </span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              {formatTnd(getDeliveryFeeTnd())}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-headline text-title-md text-on-surface uppercase">
            TOTAL
          </span>
          <span className="font-headline text-headline-md text-on-surface tabular-nums">
            {formatTnd(getTotalTnd())}
          </span>
        </div>

        <Link
          href="/checkout"
          className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
        >
          <span className="font-headline text-label-lg">
            PROCEED TO CHECKOUT
          </span>
        </Link>

        <p className="font-body text-body-sm text-on-surface-variant text-center">
          Cash on Delivery (COD) &amp; Bank Card supported at checkout.
        </p>
      </aside>
    </div>
  );
}

