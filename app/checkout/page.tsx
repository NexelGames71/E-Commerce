"use client";

import { useCart, getCartProducts } from "@/components/Cart";
import { useEffect, useState } from "react";
import Link from "next/link";

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2);
}

export default function CheckoutPage() {
  const { cart, clear } = useCart();
  const [items, setItems] = useState<
    { product: any; quantity: number; lineTotal: number }[]
  >([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState<"form" | "payment" | "confirmation">("form");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    (async () => {
      const { items, subtotal } = await getCartProducts(cart);
      setItems(items);
      setSubtotal(subtotal);
      setLoading(false);
    })();
  }, [cart]);

  if (loading) return <div className="p-8">Loading checkout...</div>;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 inline-block">
          Browse products
        </Link>
      </div>
    );
  }

  if (step === "confirmation") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="bg-green-100 border border-green-200 rounded-2xl p-8 inline-block mb-8">
          <span className="text-4xl mb-4 block">✅</span>
          <h2 className="text-3xl font-bold text-green-900 mb-2">Order placed!</h2>
          <p className="text-green-700">Thank you for your order.</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <p className="text-gray-600 mb-2">Order number</p>
          <p className="text-xl font-mono font-bold">{orderNumber}</p>
          <p className="text-gray-600 mt-2">
            Total paid: {'$' + formatPrice(subtotal)}
          </p>
          <p className="text-sm text-gray-500 mt-4">
            This is a demo order — no real payment was processed.
          </p>
        </div>
        <Link
          href="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg inline-block"
        >
          Back to store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="text-gray-500">
          {items.length} item{items.length !== 1 ? "s" : ""}
        </p>
      </div>

      {step === "form" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep("payment");
          }}
          className="bg-white rounded-xl border border-gray-200 p-8 mb-8"
        >
          <h2 className="text-lg font-semibold mb-6">Shipping details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full name
              </label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Continue to payment
          </button>
        </form>
      )}

      {step === "payment" && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
          <h2 className="text-lg font-semibold mb-6">Demo payment</h2>
          <p className="text-sm text-gray-600 mb-6">
            Enter any test card details. No real money will be charged.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card number
              </label>
              <input
                type="text"
                placeholder="4242 4242 4242 4242"
                maxLength={19}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry
                </label>
                <input
                  type="text"
                  placeholder="12/34"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVC
                </label>
                <input
                  type="text"
                  placeholder="123"
                  maxLength={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
          <button
            onClick={async () => {
              setPaying(true);
              // Simulate demo payment processing
              await new Promise((r) => setTimeout(r, 1200));
              const num = "ORD-" + Math.random().toString(36).toUpperCase().slice(0, 6);
              setOrderNumber(num);
              clear();
              setStep("confirmation");
              setPaying(false);
            }}
            disabled={paying}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {paying
              ? "Processing payment..."
              : "Pay $" + formatPrice(subtotal) + " (demo)"}
          </button>
          <p className="mt-4 text-xs text-gray-500 text-center">
            Demo mode — any card works. No real charges.
          </p>
        </div>
      )}
    </div>
  );
}
