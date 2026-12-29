import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description:
    "Review your KAVRO shopping bag and proceed to Tunisian checkout.",
};

export default function CartPage() {
  return (
    <SiteChrome>
      <div className="max-w-7xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">
              YOUR BAG
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface uppercase mt-gutter-xs">
              SHOPPING BAG
            </h1>
          </div>
        </div>

        <CartClient />
      </div>
    </SiteChrome>
  );
}

