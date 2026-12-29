import type { Product } from "./product";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  colorName: string;
  image: string;
  priceTnd: number | null;
  quantity: number;
  maxOrderQty: number;
}

export interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  isDrawerOpen: boolean;
  discountCode: string;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number, openDrawerAfter?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  setDiscountCode: (code: string) => void;
  getSubtotalTnd: () => number | null;
  getDeliveryFeeTnd: () => number | null;
  getTotalTnd: () => number | null;
}

