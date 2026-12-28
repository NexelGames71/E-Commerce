"use client";

import { useState, useCallback, useEffect } from "react";
import { getProduct, type Product } from "@/lib/data";

export interface CartItem {
  productId: string;
  quantity: number;
}

const CART_KEY = "nexshop_cart";

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCart(loadCart());
    setLoading(false);
  }, []);

  const save = useCallback((next: CartItem[]) => {
    setCart(next);
    saveCart(next);
  }, []);

  const add = useCallback(
    async (productId: string, quantity = 1) => {
      const next = [...cart];
      const existing = next.find((i) => i.productId === productId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        next.push({ productId, quantity });
      }
      save(next);
    },
    [cart, save]
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        remove(productId);
        return;
      }
      const next = [...cart];
      const existing = next.find((i) => i.productId === productId);
      if (existing) {
        existing.quantity = quantity;
      } else {
        next.push({ productId, quantity });
      }
      save(next);
    },
    [cart, save]
  );

  const remove = useCallback(
    (productId: string) => {
      const next = cart.filter((i) => i.productId !== productId);
      save(next);
    },
    [cart, save]
  );

  const clear = useCallback(() => {
    save([]);
  }, [save]);

  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return {
    cart,
    loading,
    itemCount,
    add,
    setQuantity,
    remove,
    clear,
  };
}

export async function getCartProducts(cart: CartItem[]) {
  const items: { product: Product; quantity: number; lineTotal: number }[] = [];
  let subtotal = 0;
  for (const item of cart) {
    const product = await getProduct(item.productId);
    if (product) {
      const lineTotal = product.price * item.quantity;
      subtotal += lineTotal;
      items.push({ product, quantity: item.quantity, lineTotal });
    }
  }
  return { items, subtotal };
}
