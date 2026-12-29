"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/providers/CartProvider";
import { useI18n } from "@/providers/I18nProvider";
import { formatTnd } from "@/lib/currency";

export function CartDrawer() {
  const {
    items,
    itemCount,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    getSubtotalTnd,
  } = useCart();
  const { dict } = useI18n();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={dict.cart.title}
    >
      {/* Solid dark scrim (no blur/glassmorphism per design system) */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/75 cursor-default"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-surface border-s border-outline-variant h-full flex flex-col">
        <div className="h-16 px-gutter-lg border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag className="w-5 h-5 text-on-surface" aria-hidden="true" />
            <h2 className="font-headline text-title-md text-on-surface uppercase">
              {dict.cart.title} ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-sm text-on-surface transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-section-sm">
              <ShoppingBag
                className="w-12 h-12 text-on-surface-variant"
                aria-hidden="true"
              />
              <h3 className="font-headline text-headline-md text-on-surface uppercase">
                {dict.cart.emptyTitle}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
                {dict.cart.emptyDesc}
              </p>
              <Link
                href="/products/kavro-maglock"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm font-headline text-label-lg uppercase transition-colors"
              >
                {dict.cart.shopMaglock}
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-gutter-md">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-md flex gap-gutter-md"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative w-20 h-20 shrink-0 rounded-sm overflow-hidden border border-outline-variant bg-surface-container"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-sm">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-headline text-title-md text-on-surface uppercase hover:text-on-surface-variant truncate block"
                        >
                          {item.name}
                        </Link>
                        <p className="font-body text-body-sm text-on-surface-variant truncate">
                          {item.colorName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-on-surface-variant hover:text-on-surface p-1"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div className="inline-flex items-center border border-outline-variant rounded-sm bg-surface">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono text-mono-md text-on-surface tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-mono text-mono-md text-on-surface tabular-nums">
                        {formatTnd(
                          item.priceTnd === null
                            ? null
                            : item.priceTnd * item.quantity,
                        )}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-outline-variant p-gutter-lg bg-surface-container-low flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">
                {dict.cart.subtotal}
              </span>
              <span className="font-headline text-title-lg text-on-surface tabular-nums">
                {formatTnd(getSubtotalTnd())}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm font-headline text-label-lg uppercase transition-colors"
              >
                {dict.cart.proceedToCheckout}
              </Link>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="w-full inline-flex items-center justify-center bg-transparent border border-on-surface hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface px-gutter-xl py-gutter-sm rounded-sm font-headline text-label-md uppercase transition-colors"
              >
                {dict.cart.viewBag}
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

