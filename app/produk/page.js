import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { getProducts } from "@/lib/api/products";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import { formatRupiah } from "@/lib/format";

export const metadata = {
  title: "Produk",
  description: "Semua varian soft cookies Addict Bite Cookie.",
};

export default async function ProductPage() {
  const cookies = await getProducts({ category: "soft" });
  return (
    <section className="bg-orange-50 px-4 py-6 sm:px-6 sm:py-8 md:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {cookies.map((product) => (
          <Link key={product.id} href={`/produk/${product.slug}`} className="block h-full">
            <div className="flex h-full flex-col items-center rounded-2xl bg-white p-3 shadow-sm transition hover:shadow-md sm:p-4">
              <ProductImage
                src={product.thumbnail}
                alt={product.name}
                width={180}
                height={180}
                sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 45vw"
                className="mx-auto h-auto w-full rounded-full object-cover"
              />
              <h3 className="mt-3 line-clamp-2 text-center text-sm font-semibold text-gray-900 sm:text-lg">{product.name}</h3>
              <p className="text-xs text-gray-600 sm:text-sm">{formatRupiah(product.price)}</p>
              <AvailabilityBadge product={product} className="mt-2" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
