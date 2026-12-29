import type { Metadata } from "next";
import Link from "next/link";
import { KavroLogo } from "@/components/layout/KavroLogo";
import { OrderConfirmationClient } from "@/components/checkout/OrderConfirmationClient";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your KAVRO order confirmation summary.",
};

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-lg">
          <KavroLogo />
          <Link
            href="/shop"
            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors"
          >
            SHOP
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-lg">
        <OrderConfirmationClient />
      </main>

      <footer className="bg-surface border-t border-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-mono text-label-sm text-on-surface-variant">
            © 2026 KAVRO · POWER. PRECISION. INNOVATION.
          </p>
          <Link
            href="/faq"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            FAQ
          </Link>
        </div>
      </footer>
    </div>
  );
}

