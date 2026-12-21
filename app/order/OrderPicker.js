'use client';

import { useRouter } from "next/navigation";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/components/CartProvider";
import { formatRupiah } from "@/lib/format";
import AvailabilityBadge from "@/components/AvailabilityBadge";

export default function OrderPicker({ products }) {
  const router = useRouter();
  const cart = useCart();
  const selectedCount = products.filter((p) => cart.qtyOf(p.id) > 0).length;

  const handleLanjut = () => {
    if (selectedCount === 0) {
      alert("Pilih setidaknya satu produk sebelum lanjut.");
      return;
    }
    router.push("/summary");
  };

  return (
    <>
      {products.map((p) => {
        const qty = cart.qtyOf(p.id);
        const maxed = p.remaining != null && qty >= p.remaining;
        return (
          <div
            key={p.id}
            className="flex flex-col gap-3 border-b border-orange-100 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <ProductImage
                src={p.thumbnail}
                alt={p.name}
                width={64}
                height={64}
                sizes="64px"
                className="size-16 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <div className="font-semibold leading-snug text-gray-900">{p.name}</div>
                <div className="mt-0.5 text-sm text-gray-700">{formatRupiah(p.price)}</div>
                <AvailabilityBadge product={p} className="mt-1" />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="flex items-center gap-1 rounded-lg bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => cart.add(p.id, -1)}
                  disabled={qty === 0}
                  aria-label={`Kurangi ${p.name}`}
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md bg-orange-700 text-lg leading-none text-white transition-colors hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  –
                </button>
                <span className="w-8 text-center font-medium tabular-nums text-gray-900" aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => cart.add(p.id, 1)}
                  disabled={maxed}
                  aria-label={`Tambah ${p.name}`}
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md bg-orange-700 text-lg leading-none text-white transition-colors hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
              <div className="min-w-[5.5rem] text-right text-sm font-semibold tabular-nums text-gray-800 sm:w-28">
                {formatRupiah(p.price * qty)}
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className="mt-6 min-h-12 w-full cursor-pointer rounded-xl bg-orange-700 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900"
        onClick={handleLanjut}
      >
        Lanjut
      </button>
    </>
  );
}
