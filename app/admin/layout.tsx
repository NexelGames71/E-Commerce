"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const ADMIN_PASSWORD = "admin123";
const ADMIN_KEY = "nexshop_admin";

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [unlocking, setUnlocking] = useState(false);

  if (typeof window !== "undefined" && localStorage.getItem(ADMIN_KEY) === "1") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-xl border border-gray-200 p-8 w-full max-w-md shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-2">Admin Login</h1>
        <p className="text-center text-gray-500 mb-8">Enter the admin password to continue</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setUnlocking(true);
            setTimeout(() => {
              if (password === ADMIN_PASSWORD) {
                localStorage.setItem(ADMIN_KEY, "1");
                router.push("/admin");
              } else {
                setError("Incorrect password");
                setUnlocking(false);
              }
            }, 400);
          }}
        >
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          {error && (
            <p className="mb-4 text-sm text-red-600">{error}</p>
          )}
          <button
            type="submit"
            disabled={unlocking}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {unlocking ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-xs text-center text-gray-400">
          Demo password: admin123
        </p>
      </div>
    </div>
  );
}
