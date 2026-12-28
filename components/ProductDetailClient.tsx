"use client";

import { useCart } from "@/components/Cart";
import Link from "next/link";
import type { Product } from "@/lib/data";

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2);
}

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const { add, itemCount } = useCart();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="inline-block mb-6 text-sm text-blue-600 hover:text-blue-800"
      >
        ← Back to store
      </Link>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center text-8xl mb-4">
            {product.image}
          </div>
          <p className="text-gray-500 text-sm">
            {product.stock === 0 ? "Out of stock" : product.stock + " in stock"}
          </p>
        </div>
        <div className="lg:w-1/2">
          <h1 className="text-3xl font-bold tracking-tight mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <div className="mb-6">
            <span className="text-2xl font-bold">{'$' + formatPrice(product.price)}</span>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const qty = Number(formData.get("quantity")) || 1;
              add(product.id, qty);
            }}
            className="flex items-center gap-4 mb-6"
          >
            <label className="font-medium text-gray-700">Quantity</label>
            <input
              name="quantity"
              type="number"
              min="1"
              max={product.stock}
              defaultValue="1"
              className="w-20 border border-gray-300 rounded-lg px-3 py-2 text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            <button
              type="submit"
              disabled={product.stock === 0}
              className="ml-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {product.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>
          </form>
          <p className="text-sm text-gray-500">
            {itemCount} item{itemCount !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </div>
    </div>
  );
}
