'use client';

import { useRouter } from "next/navigation";
import { useCart } from "./CartProvider";
import { availability } from "@/lib/availability";

export default function AddToCartButton({ product, className = "" }) {
  const router = useRouter();
  const cart = useCart();
  const { orderable, label } = availability(product);

  if (!orderable) {
    return (
      <button
        disabled
        className={`inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 sm:w-auto sm:text-base ${className}`}
      >
        {label}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        // tidak melebihi sisa kuota; server tetap memvalidasi saat order
        if (product.remaining == null || cart.qtyOf(product.id) < product.remaining) cart.add(product.id);
        router.push("/order");
      }}
      className={`inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 sm:w-auto sm:text-base ${className}`}
    >
      Pesan Sekarang
    </button>
  );
}
