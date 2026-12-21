'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { createOrder } from "@/lib/api/orders";
import { formatRupiah } from "@/lib/format";

const input = "min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900";
const label = "block text-sm font-medium text-gray-900";

export default function SummaryForm({ products }) {
  const router = useRouter();
  const cart = useCart();
  const [loading, setLoading] = useState(false);

  const lines = cart.items
    .map((i) => ({ product: products.find((p) => p.id === i.productId), qty: i.qty }))
    .filter((l) => l.product);
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || lines.length === 0) return;
    const form = new FormData(e.currentTarget);

    // Buka tab WhatsApp SEKARANG (masih di dalam klik user) supaya tidak
    // diblokir popup blocker; URL-nya diisi setelah order berhasil.
    const waWindow = window.open("", "_blank");

    setLoading(true);
    try {
      const result = await createOrder({
        items: lines.map((l) => ({ productId: l.product.id, qty: l.qty })),
        customer: {
          name: form.get("nama"),
          phone: form.get("phone"),
          address: form.get("alamat"),
        },
        shipping: form.get("pengiriman"),
        payment: form.get("pembayaran"),
        note: form.get("pesan"),
      });

      try {
        sessionStorage.setItem(
          "lastOrder",
          JSON.stringify({ orderCode: result.orderCode, total: result.total, waUrl: result.waUrl })
        );
      } catch {}
      if (waWindow) waWindow.location.href = result.waUrl;
      cart.clear();
      router.push("/success");
    } catch (error) {
      waWindow?.close();
      alert(error.message);
      router.refresh(); // muat ulang katalog bila penyebabnya ketersediaan/kuota
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 p-4 sm:space-y-6 sm:p-6">
      <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">Ringkasan Pesanan</h1>

      <ul className="space-y-3 rounded-xl bg-white p-4 shadow">
        {cart.ready && lines.length === 0 && (
          <li className="text-gray-700">Keranjang masih kosong.</li>
        )}
        {lines.map(({ product, qty }) => (
          <li key={product.id} className="flex items-center justify-between gap-3 border-b pb-3">
            <div className="min-w-0">
              <p className="text-sm leading-snug text-gray-900 sm:text-base">{product.name}</p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => cart.add(product.id, -1)}
                  disabled={qty === 0}
                  aria-label={`Kurangi ${product.name}`}
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg bg-gray-200 text-lg text-gray-900 transition-colors hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-40 sm:size-8 sm:text-base"
                >
                  -
                </button>
                <span className="min-w-6 text-center tabular-nums text-gray-900">{qty}</span>
                <button
                  type="button"
                  disabled={product.remaining != null && qty >= product.remaining}
                  onClick={() => cart.add(product.id, 1)}
                  aria-label={`Tambah ${product.name}`}
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg bg-gray-200 text-lg text-gray-900 transition-colors hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-40 sm:size-8 sm:text-base"
                >
                  +
                </button>
              </div>
            </div>
            <span className="shrink-0 text-sm tabular-nums text-gray-900">{formatRupiah(product.price * qty)}</span>
          </li>
        ))}
        <li className="flex justify-between pt-1 font-semibold text-gray-900">
          <span>Total</span>
          <span className="tabular-nums">{formatRupiah(total)}</span>
        </li>
        <li>
          <button
            type="button"
            onClick={() => router.push("/order")}
            className="min-h-11 w-full cursor-pointer rounded-lg bg-gray-200 px-3 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300"
          >
            ← Tambah Pesanan
          </button>
        </li>
      </ul>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow sm:p-5">
        <div>
          <label htmlFor="nama" className={label}>Nama</label>
          <input id="nama" name="nama" type="text" autoComplete="name" className={input} required maxLength={100} />
        </div>

        <div>
          <label htmlFor="phone" className={label}>Nomor WhatsApp</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="08xxxxxxxxxx"
            pattern="(\+62|62|0)8[0-9\s\-]{8,16}"
            title="Contoh: 081234567890"
            className={input}
            required
          />
        </div>

        <div>
          <label htmlFor="alamat" className={label}>Alamat</label>
          <textarea id="alamat" name="alamat" autoComplete="street-address" className={input} required maxLength={500} />
        </div>

        <div>
          <label htmlFor="pembayaran" className={label}>Pembayaran</label>
          <select id="pembayaran" name="pembayaran" className={input} defaultValue="" required>
            <option value="" disabled>Pilih</option>
            <option value="qris">Qris</option>
            <option value="cash">Cash</option>
          </select>
        </div>

        <div>
          <label htmlFor="pengiriman" className={label}>Pengiriman</label>
          <select id="pengiriman" name="pengiriman" className={input} defaultValue="" required>
            <option value="" disabled>Pilih</option>
            <option value="pickup">Ambil di tempat</option>
            <option value="gosend">GoSend</option>
            <option value="paxel">Paxel</option>
          </select>
        </div>

        <div>
          <label htmlFor="pesan" className={label}>Pesan Tambahan (opsional)</label>
          <textarea id="pesan" name="pesan" className={input} maxLength={500} />
        </div>

        <button
          type="submit"
          disabled={loading || lines.length === 0}
          className={`min-h-12 w-full rounded-xl px-4 py-3 text-base font-semibold transition ${
            loading || lines.length === 0
              ? "cursor-not-allowed bg-orange-200 text-orange-900"
              : "cursor-pointer bg-orange-700 text-white hover:bg-orange-800 active:bg-orange-900"
          }`}
        >
          {loading ? "Mengirim Pesanan..." : "Pesan"}
        </button>
      </form>
    </div>
  );
}
