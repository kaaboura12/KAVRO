"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { TUNISIA_DELIVERY_FEE_TND } from "@/data/products";
import type { CartContextValue, CartItem } from "@/types/cart";
import type { Product } from "@/types/product";

const STORAGE_KEY = "kavro_cart_v1";
const EMPTY_ITEMS: CartItem[] = [];

const cartListeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_ITEMS;

function notifyCartListeners() {
  for (const listener of cartListeners) {
    listener();
  }
}

function subscribeToCart(listener: () => void): () => void {
  cartListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? (parsed as CartItem[]) : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function writeCart(nextItems: CartItem[]) {
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedItems = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    cachedItems = nextItems;
  }
  notifyCartListeners();
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState("");

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product: Product, quantity = 1, openDrawerAfter = true) => {
      const safeQty = Math.max(1, Math.min(quantity, product.maxOrderQty));
      const current = getCartSnapshot();
      const existing = current.find((item) => item.productId === product.id);
      const nextItems = existing
        ? current.map((item) =>
            item.productId === product.id
              ? {
                  ...item,
                  quantity: Math.min(
                    item.quantity + safeQty,
                    product.maxOrderQty,
                  ),
                }
              : item,
          )
        : [
            ...current,
            {
              productId: product.id,
              slug: product.slug,
              name: product.name,
              subtitle: product.subtitle,
              colorName: product.colorName,
              image:
                product.images[0]?.src ?? "/images/maglock-studio-hero.png",
              priceTnd: product.priceTnd,
              quantity: safeQty,
              maxOrderQty: product.maxOrderQty,
            },
          ];
      writeCart(nextItems);
      if (openDrawerAfter) {
        setIsDrawerOpen(true);
      }
    },
    [],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getCartSnapshot();
    const nextItems = current
      .map((item) => {
        if (item.productId !== productId) return item;
        const clamped = Math.min(Math.max(0, quantity), item.maxOrderQty);
        return { ...item, quantity: clamped };
      })
      .filter((item) => item.quantity > 0);
    writeCart(nextItems);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = getCartSnapshot();
    writeCart(current.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
    setDiscountCode("");
  }, []);

  const getSubtotalTnd = useCallback((): number | null => {
    if (items.length === 0) return 0;
    if (items.some((item) => item.priceTnd === null)) return null;
    return items.reduce(
      (sum, item) => sum + (item.priceTnd ?? 0) * item.quantity,
      0,
    );
  }, [items]);

  const getDeliveryFeeTnd = useCallback((): number | null => {
    if (items.length === 0) return 0;
    return TUNISIA_DELIVERY_FEE_TND;
  }, [items]);

  const getTotalTnd = useCallback((): number | null => {
    if (items.length === 0) return 0;
    const subtotal = getSubtotalTnd();
    const delivery = getDeliveryFeeTnd();
    if (subtotal === null || delivery === null) return null;
    return subtotal + delivery;
  }, [items, getSubtotalTnd, getDeliveryFeeTnd]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      isDrawerOpen,
      discountCode,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setDiscountCode,
      getSubtotalTnd,
      getDeliveryFeeTnd,
      getTotalTnd,
    }),
    [
      items,
      itemCount,
      isDrawerOpen,
      discountCode,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getSubtotalTnd,
      getDeliveryFeeTnd,
      getTotalTnd,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
