"use client";

import { useCart, getCartProducts } from "@/components/Cart";
import Link from "next/link";
import { useEffect, useState } from "react";

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2);
}

export default function CartPage() {
  const { cart, itemCount, remove, setQuantity, clear } = useCart();
  const [items, setItems] = useState<
    { product: any; quantity: number; lineTotal: number }[]
  >([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { items, subtotal } = await getCartProducts(cart);
      setItems(items);
      setSubtotal(subtotal);
      setLoading(false);
    })();
  }, [cart]);

  if (loading) return <div className="p-8">Loading cart...</div>;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 inline-block">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Cart</h1>
        <p className="text-gray-500">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">Product</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">Price</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">Quantity</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">Total</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.map(({ product, quantity, lineTotal }) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-bg">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{product.image}</span>
                        <div>
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-500">{product.stock} in stock</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">${formatPrice(product.price)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          disabled={quantity <= 1}
                          className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-sm font-medium"
                        >
                          −
                        </button>
                        <span className="font-medium">{quantity}</span>
                        <button
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-sm font-medium"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      ${formatPrice(lineTotal)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => remove(product.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {items.length > 0 && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={clear}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Clear cart
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Order summary</h2>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span>${formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-600">Free</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>${formatPrice(subtotal)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-center transition-colors"
            >
              Proceed to checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
