import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { KavroLogo } from "@/components/layout/KavroLogo";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout (Tunisia)",
  description:
    "Complete your KAVRO order with Cash on Delivery across all 24 Tunisian governorates.",
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal Focused Checkout Header */}
      <header className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
          <KavroLogo />
          <div className="hidden sm:flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant uppercase">
            <Lock className="w-4 h-4 text-on-surface" aria-hidden="true" />
            <span>TUNISIA CHECKOUT</span>
          </div>
          <Link
            href="/cart"
            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors"
          >
            BACK TO BAG
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm">
        <CheckoutClient />
      </main>

      <footer className="bg-surface border-t border-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-mono text-label-sm text-on-surface-variant">
            © 2026 KAVRO · TUNISIA
          </p>
          <p className="font-mono text-label-sm text-on-surface-variant">
            Need help? support@kavro.tn
          </p>
        </div>
      </footer>
    </div>
  );
}

