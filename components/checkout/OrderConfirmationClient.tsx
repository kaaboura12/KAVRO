"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useSyncExternalStore } from "react";
import { LAST_ORDER_STORAGE_KEY } from "./CheckoutClient";
import { formatTnd } from "@/lib/currency";
import type { PrototypeOrderRecord } from "@/types/order";

function subscribeToOrder() {
  return () => {};
}

function getOrderSnapshot(): string | null {
  try {
    return window.sessionStorage.getItem(LAST_ORDER_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerOrderSnapshot(): string | null {
  return null;
}

export function OrderConfirmationClient() {
  const rawOrder = useSyncExternalStore(
    subscribeToOrder,
    getOrderSnapshot,
    getServerOrderSnapshot,
  );

  let order: PrototypeOrderRecord | null = null;
  if (rawOrder) {
    try {
      order = JSON.parse(rawOrder) as PrototypeOrderRecord;
    } catch {
      order = null;
    }
  }

  const firstItem = order?.items[0];

  return (
    <div className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-lg">
        <span
          role="status"
          className="self-start inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-success text-on-success rounded-sm uppercase"
        >
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-label-sm">
            {order ? "ORDER PREVIEW CONFIRMED" : "ORDER CONFIRMED"}
          </span>
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface uppercase mt-gutter-sm">
          THANK YOU FOR YOUR ORDER.
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Your KAVRO MAGLOCK order preview has been captured. Once backend
          integration is live, our courier partner will call you to confirm
          delivery.
        </p>
        <p className="font-mono text-mono-md text-on-surface uppercase pt-gutter-xs">
          ORDER REFERENCE: {order?.reference ?? "[KVR-2026-XXXX]"}
        </p>
      </div>

      {/* Prototype Note */}
      <div className="bg-surface-container border border-outline rounded-sm px-gutter-md py-gutter-sm">
        <p className="font-mono text-label-sm text-on-surface-variant">
          NOTE: This is a frontend prototype confirmation. No real order has
          been transmitted and no payment has been processed.
        </p>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            DELIVERY DETAILS {order ? "" : "[PLACEHOLDER]"}
          </span>
          <p className="font-body text-body-md text-on-surface">
            {order?.customer.fullName ?? "[Customer Full Name]"}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {order
              ? `${order.customer.streetAddress}, ${order.customer.city}, ${order.customer.governorate}`
              : "[Street Address, Delegation, Governorate]"}
          </p>
          <p className="font-mono text-body-sm text-on-surface-variant">
            {order?.customer.phone ?? "+216 [XX XXX XXX]"}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            PAYMENT &amp; DELIVERY
          </span>
          <p className="font-body text-body-md text-on-surface">
            {order?.customer.paymentMethod === "card"
              ? "Bank Card Payment [Placeholder integration]"
              : "Cash on Delivery (COD)"}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Expected delivery: [24–72 hours Placeholder]
          </p>
        </div>
      </div>

      {/* Purchased Items */}
      <div className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        {order && order.items.length > 0 ? (
          order.items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="relative w-16 h-16 shrink-0 rounded-sm border border-outline-variant overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-title-md text-on-surface uppercase truncate">
                    {item.name}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant truncate">
                    Qty: {item.quantity} · {item.colorName}
                  </p>
                </div>
              </div>
              <div className="text-end shrink-0">
                <p className="font-mono text-label-sm text-on-surface-variant uppercase">
                  ITEM TOTAL
                </p>
                <p className="font-headline text-title-lg text-on-surface tabular-nums">
                  {formatTnd(
                    item.priceTnd === null
                      ? null
                      : item.priceTnd * item.quantity,
                  )}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md min-w-0">
              <div className="relative w-16 h-16 shrink-0 rounded-sm border border-outline-variant overflow-hidden bg-surface">
                <Image
                  src="/images/maglock-studio-hero.png"
                  alt="KAVRO MAGLOCK"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-headline text-title-md text-on-surface uppercase">
                  KAVRO MAGLOCK
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Qty: 1 · Burgundy
                </p>
              </div>
            </div>
            <div className="text-end shrink-0">
              <p className="font-mono text-label-sm text-on-surface-variant uppercase">
                TOTAL (INCL. DELIVERY)
              </p>
              <p className="font-headline text-title-lg text-on-surface tabular-nums">
                {formatTnd(firstItem ? order?.totalTnd : null)}
              </p>
            </div>
          </div>
        )}

        {order && (
          <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
            <span className="font-headline text-title-md text-on-surface uppercase">
              TOTAL (INCL. DELIVERY)
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {formatTnd(order.totalTnd)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-gutter-md">
        <Link
          href="/"
          className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
        >
          <span className="font-headline text-label-lg">CONTINUE SHOPPING</span>
        </Link>
        <Link
          href="/contact"
          className="w-full inline-flex items-center justify-center bg-transparent border border-on-surface hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
        >
          <span className="font-headline text-label-lg">CONTACT SUPPORT</span>
        </Link>
      </div>
    </div>
  );
}
