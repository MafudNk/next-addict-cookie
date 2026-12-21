import Link from "next/link";
import OrderPicker from "./OrderPicker";
import { getProducts, getCurrentCampaign } from "@/lib/api/products";

export const metadata = { title: "Pesan Cookies" };

export default async function OrderPage() {
  const [products, campaign] = await Promise.all([
    getProducts({ orderable: true }),
    getCurrentCampaign().catch(() => null),
  ]);

  return (
    <div className="mx-auto max-w-xl rounded-xl bg-orange-50 p-4 shadow-md sm:p-6">
      <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">🛒 Pesan Cookies</h2>

      {campaign?.isOpen && (
        <div className="mb-6 bg-white rounded-xl p-4 border border-orange-200">
          <h3 className="mb-2 text-base font-bold sm:text-lg">🌙 {campaign.content.headline || campaign.name}</h3>
          {campaign.content.summary && <p className="text-sm text-gray-700">{campaign.content.summary}</p>}
          <Link href="/promo" className="mt-3 inline-flex min-h-11 items-center font-medium text-orange-800 underline">
            {campaign.content.ctaLabel || "Lihat Koleksi"} →
          </Link>
        </div>
      )}

      <OrderPicker products={products} />
    </div>
  );
}
