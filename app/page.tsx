import Link from "next/link";
import { getProducts } from "@/lib/data";

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2);
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
        <p className="text-gray-500">{products.length} items</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="aspect-square bg-gray-100 flex items-center justify-center text-4xl">
              {product.image}
            </div>
            <div className="p-4">
              <h2 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                {product.name}
              </h2>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {product.description}
              </p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-lg font-bold">${formatPrice(product.price)}</span>
                {product.stock === 0 && (
                  <span className="text-xs font-medium text-red-600">Out of stock</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
