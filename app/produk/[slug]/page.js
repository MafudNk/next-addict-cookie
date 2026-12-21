import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import AddToCartButton from "@/components/AddToCartButton";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import { getProducts, getProductBySlug, getCampaign } from "@/lib/api/products";
import { formatRupiah } from "@/lib/format";

const dateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const BACK = {
  soft: { href: "/produk", label: "Semua produk" },
  hampers: { href: "/promo/hampers", label: "Semua hampers" },
  signature: { href: "/promo/signature", label: "Semua signature" },
};

export async function generateStaticParams() {
  try {
    return (await getProducts()).map((p) => ({ slug: p.slug }));
  } catch {
    return []; // BE tidak terjangkau saat build; halaman dirender saat diminta
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    ...(product.images[0] && { openGraph: { images: [product.images[0]] } }),
  };
}

// Satu halaman detail untuk semua produk (soft, signature, hampers); isinya mengikuti data BE.
export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const campaign = await getCampaign(product.campaignId).catch(() => null);
  const back = BACK[product.category] ?? BACK.soft;

  return (
    <section className="bg-orange-50 px-4 py-6 sm:py-8 md:px-20 md:py-10">
      <div className="flex flex-col gap-6 md:flex-row md:gap-10">
        <div className="w-full md:w-1/3">
          <ProductGallery images={product.images} alt={product.name} />
        </div>

        <div className="min-w-0 md:w-2/3">
          {campaign && (
            <span className="mb-3 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs text-orange-800">
              {campaign.name}
            </span>
          )}
          <h1 className="mb-2 text-xl font-bold text-gray-800 sm:text-2xl">{product.name}</h1>
          <p className="mb-4 text-lg font-semibold text-orange-800 sm:text-xl">
            {formatRupiah(product.price)} <AvailabilityBadge product={product} className="ml-2 align-middle" />
          </p>
          {product.description && <p className="mb-4 text-sm leading-relaxed text-gray-700 sm:text-base">{product.description}</p>}

          {product.ingredients.length > 0 && (
            <>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">Bahan</h2>
              <ul className="list-disc pl-5 text-gray-700 mb-6">
                {product.ingredients.map((bahan) => (
                  <li key={bahan}>{bahan}</li>
                ))}
              </ul>
            </>
          )}

          {product.bundle.length > 0 && (
            <>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">Isi Paket</h2>
              <ul className="list-disc pl-5 text-gray-700 mb-6">
                {product.bundle.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {campaign && (
            <div className="bg-orange-100 rounded-2xl p-4 text-sm space-y-1 text-gray-800 mb-6">
              <p>
                <b>Pre-Order:</b> {dateFmt.format(new Date(campaign.preorderStart))} – {dateFmt.format(new Date(campaign.preorderEnd))}
              </p>
              {product.quota != null && <p><b>Kuota:</b> {product.quota}{product.remaining != null && product.remaining < product.quota ? ` (sisa ${product.remaining})` : ""}</p>}
              {campaign.delivery.map((d) => (
                <p key={d.region}>🚚 {d.region}: {dateFmt.format(new Date(d.date))}</p>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <AddToCartButton product={product} />
            <Link
              href={back.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-orange-300 px-6 py-3 text-center text-sm font-medium text-orange-800 transition-colors hover:bg-orange-100 sm:text-base"
            >
              {back.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
