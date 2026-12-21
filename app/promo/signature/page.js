import ProductCard from "@/components/ProductCard";
import { getCampaignProducts } from "@/lib/api/products";

export const metadata = { title: "Signature" };

const humanize = (slug) => slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

export default async function SignaturePage() {
  const { campaign, products } = await getCampaignProducts("signature");

  // Kelompokkan per koleksi (data dari BE), bukan daftar kartu yang ditulis di kode.
  const groups = new Map();
  for (const p of products) groups.set(p.collection ?? "", [...(groups.get(p.collection ?? "") ?? []), p]);
  const sections = [...groups.entries()];

  return (
    <main className="bg-orange-50 px-4 py-8 sm:px-6 sm:py-12 md:px-20">
      <h1 className="mb-2 text-center text-2xl font-bold text-gray-900 sm:text-3xl">🌙 Signature</h1>
      {campaign && <p className="mb-8 text-center text-sm text-gray-600 sm:mb-10 sm:text-base">{campaign.name}</p>}

      {sections.length === 0 && <p className="text-center text-gray-600">Belum ada produk signature untuk campaign ini.</p>}

      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-12">
        {sections.map(([collection, items]) => (
          <section key={collection || "lainnya"}>
            {sections.length > 1 && collection && (
              <h2 className="mb-3 text-lg font-semibold text-gray-900 sm:mb-4 sm:text-xl">{humanize(collection)}</h2>
            )}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
