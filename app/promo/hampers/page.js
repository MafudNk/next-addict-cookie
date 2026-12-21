import ProductCard from "@/components/ProductCard";
import { getCampaignProducts } from "@/lib/api/products";

export const metadata = { title: "Hampers" };

export default async function HampersPage() {
  const { campaign, products } = await getCampaignProducts("hampers");

  return (
    <main className="bg-orange-50 px-4 py-8 sm:px-6 sm:py-12 md:px-20">
      <h1 className="mb-2 text-center text-2xl font-bold text-gray-900 sm:text-3xl">🎁 Hampers</h1>
      {campaign && <p className="mb-8 text-center text-sm text-gray-600 sm:mb-10 sm:text-base">{campaign.name}</p>}

      {products.length === 0 ? (
        <p className="text-center text-gray-600">Belum ada hampers untuk campaign ini.</p>
      ) : (
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
          {products.map((p) => (
            <div key={p.id}>
              <ProductCard product={p} />
              {p.quota != null && <p className="text-xs text-red-500 mt-2 text-center">Kuota terbatas ({p.quota} box)</p>}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
