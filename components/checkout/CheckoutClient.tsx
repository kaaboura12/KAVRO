"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useState, type FormEvent } from "react";
import { TUNISIAN_GOVERNORATES } from "@/data/tunisia";
import { formatTnd } from "@/lib/currency";
import { checkoutSchema } from "@/lib/validation";
import { useCart } from "@/providers/CartProvider";
import type { PaymentMethod, PrototypeOrderRecord } from "@/types/order";

export const LAST_ORDER_STORAGE_KEY = "kavro_last_prototype_order_v1";

function generatePrototypeOrderRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
  return `KVR-2026-PROTO-${timestamp}`;
}

type FieldErrors = Partial<Record<string, string>>;

export function CheckoutClient() {
  const router = useRouter();
  const { items, getSubtotalTnd, getDeliveryFeeTnd, getTotalTnd, clearCart } =
    useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [governorate, setGovernorate] = useState("Tunis");
  const [city, setCity] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const subtotalTnd = getSubtotalTnd();
  const deliveryFeeTnd = getDeliveryFeeTnd();
  const totalTnd = getTotalTnd();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});

    const result = checkoutSchema.safeParse({
      fullName,
      phone,
      email,
      governorate,
      city,
      streetAddress,
      deliveryInstructions,
      paymentMethod,
    });

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);

    const prototypeRef = generatePrototypeOrderRef();
    const record: PrototypeOrderRecord = {
      reference: prototypeRef,
      createdAt: new Date().toISOString(),
      customer: result.data,
      items,
      subtotalTnd,
      deliveryFeeTnd,
      totalTnd,
      isPrototype: true,
    };

    try {
      window.sessionStorage.setItem(
        LAST_ORDER_STORAGE_KEY,
        JSON.stringify(record),
      );
    } catch {
      // Ignore storage errors
    }

    clearCart();
    router.push("/order-confirmation");
  };

  if (items.length === 0 && !submitting) {
    return (
      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-section-sm text-center flex flex-col items-center gap-gutter-md max-w-xl mx-auto">
        <ShoppingBag
          className="w-12 h-12 text-on-surface-variant"
          aria-hidden="true"
        />
        <h1 className="font-headline text-headline-md text-on-surface uppercase">
          YOUR BAG IS EMPTY
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Add KAVRO MAGLOCK to your bag before proceeding to checkout.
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
      {/* Left: Single-Page Tunisian Checkout Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7 flex flex-col gap-gutter-xl"
      >
        {/* Frontend Prototype Notice */}
        <div
          role="note"
          className="bg-surface-container border border-outline rounded-sm px-gutter-md py-gutter-sm"
        >
          <p className="font-mono text-label-sm text-on-surface-variant">
            FRONTEND PREVIEW: Order submission is simulated locally (no real
            payment is charged and no order is sent to a backend server yet).
          </p>
        </div>

        {/* 1. Customer Information */}
        <section className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-title-lg text-on-surface uppercase border-b border-outline-variant pb-gutter-sm">
            1. CUSTOMER INFORMATION
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs sm:col-span-2">
              <span className="font-label text-label-md text-on-surface uppercase">
                Full name
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Youssef Ben Ali"
                aria-invalid={Boolean(errors.fullName)}
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
              />
              {errors.fullName && (
                <span className="font-body text-body-sm text-error">
                  {errors.fullName}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface uppercase">
                Phone number (Tunisia)
              </span>
              <input
                type="tel"
                required
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+216 20 000 000"
                aria-invalid={Boolean(errors.phone)}
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-mono text-mono-md"
              />
              {errors.phone && (
                <span className="font-body text-body-sm text-error">
                  {errors.phone}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface uppercase">
                Email (Optional)
              </span>
              <input
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="athlete@kavro.tn"
                aria-invalid={Boolean(errors.email)}
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
              />
              {errors.email && (
                <span className="font-body text-body-sm text-error">
                  {errors.email}
                </span>
              )}
            </label>
          </div>
        </section>

        {/* 2. Delivery Information */}
        <section className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface uppercase border-b border-outline-variant pb-gutter-sm">
            2. DELIVERY ADDRESS (TUNISIA)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface uppercase">
                Governorate
              </span>
              <select
                required
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                aria-invalid={Boolean(errors.governorate)}
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
              >
                <option value="">Select Governorate</option>
                {TUNISIAN_GOVERNORATES.map((gov) => (
                  <option key={gov} value={gov}>
                    {gov}
                  </option>
                ))}
              </select>
              {errors.governorate && (
                <span className="font-body text-body-sm text-error">
                  {errors.governorate}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface uppercase">
                City / Delegation
              </span>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="La Marsa / Lac 2"
                aria-invalid={Boolean(errors.city)}
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
              />
              {errors.city && (
                <span className="font-body text-body-sm text-error">
                  {errors.city}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs sm:col-span-2">
              <span className="font-label text-label-md text-on-surface uppercase">
                Full street address
              </span>
              <input
                type="text"
                required
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="Street name, building, apartment"
                aria-invalid={Boolean(errors.streetAddress)}
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
              />
              {errors.streetAddress && (
                <span className="font-body text-body-sm text-error">
                  {errors.streetAddress}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs sm:col-span-2">
              <span className="font-label text-label-md text-on-surface uppercase">
                Delivery instructions (Optional)
              </span>
              <input
                type="text"
                value={deliveryInstructions}
                onChange={(e) => setDeliveryInstructions(e.target.value)}
                placeholder="Call before arrival, landmark, preferred time"
                className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
              />
            </label>
          </div>
        </section>

        {/* 3. Payment Method */}
        <section className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface uppercase border-b border-outline-variant pb-gutter-sm">
            3. PAYMENT METHOD
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            <label
              className={`rounded-sm p-gutter-md flex items-start sm:items-center gap-gutter-md cursor-pointer transition-colors ${
                paymentMethod === "cod"
                  ? "bg-surface-container border-2 border-primary"
                  : "bg-surface border border-outline-variant"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="mt-1 sm:mt-0 accent-primary w-4 h-4"
              />
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-title-md text-on-surface">
                    Cash on Delivery (COD)
                  </span>
                  <span className="font-mono text-label-sm bg-primary text-on-primary px-gutter-sm py-gutter-xs rounded-sm uppercase">
                    RECOMMENDED
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Pay in Tunisian Dinars (TND) directly to the courier upon
                  delivery.
                </p>
              </div>
            </label>

            <label
              className={`rounded-sm p-gutter-md flex items-start sm:items-center gap-gutter-md cursor-pointer transition-colors ${
                paymentMethod === "card"
                  ? "bg-surface-container border-2 border-primary"
                  : "bg-surface border border-outline-variant"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
                className="mt-1 sm:mt-0 accent-primary w-4 h-4"
              />
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-md text-on-surface">
                  Bank Card Payment
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Tunisian bank card / CIB &amp; international cards [Placeholder
                  integration].
                </p>
              </div>
            </label>
          </div>
        </section>

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors disabled:opacity-60"
        >
          <span className="font-headline text-label-lg">
            {submitting
              ? "PROCESSING PREVIEW..."
              : `PLACE ORDER — ${formatTnd(totalTnd)}`}
          </span>
        </button>
      </form>

      {/* Right: Order Summary */}
      <aside className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-lg lg:sticky lg:top-24">
        <h2 className="font-headline text-title-lg text-on-surface uppercase border-b border-outline-variant pb-gutter-md">
          ORDER SUMMARY
        </h2>

        <ul className="flex flex-col gap-gutter-md">
          {items.map((item) => (
            <li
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
              <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                {formatTnd(
                  item.priceTnd === null ? null : item.priceTnd * item.quantity,
                )}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-gutter-sm border-y border-outline-variant py-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">
              Subtotal
            </span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              {formatTnd(subtotalTnd)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">
              Delivery Fee (Tunisia)
            </span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              {formatTnd(deliveryFeeTnd)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-headline text-title-lg text-on-surface uppercase">
            TOTAL
          </span>
          <span className="font-headline text-headline-md text-on-surface tabular-nums">
            {formatTnd(totalTnd)}
          </span>
        </div>
      </aside>
    </div>
  );
}
