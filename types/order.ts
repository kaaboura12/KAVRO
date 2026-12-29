import type { CartItem } from "./cart";

export type PaymentMethod = "cod" | "card";

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email?: string;
  governorate: string;
  city: string;
  streetAddress: string;
  deliveryInstructions?: string;
  paymentMethod: PaymentMethod;
}

export interface PrototypeOrderRecord {
  reference: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: CartItem[];
  subtotalTnd: number | null;
  deliveryFeeTnd: number | null;
  totalTnd: number | null;
  isPrototype: true;
}

