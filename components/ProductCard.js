import Link from "next/link";
import ProductImage from "./ProductImage";
import AvailabilityBadge from "./AvailabilityBadge";
import { formatRupiah } from "@/lib/format";

export default function ProductCard({ product }) {
  return (
    <Link href={`/produk/${product.slug}`} className="block h-full">
      <div className="flex h-full flex-col rounded-2xl bg-white p-3 shadow-sm transition hover:shadow-md sm:rounded-3xl sm:p-4">
        <ProductImage
          src={product.thumbnail}
          alt={product.name}
          width={300}
          height={300}
          sizes="(min-width: 768px) 30vw, 45vw"
          className="mx-auto mb-3 h-auto w-full rounded-xl object-cover sm:mb-4 sm:rounded-2xl"
        />
        <h3 className="line-clamp-2 text-center text-sm font-semibold text-gray-900 sm:text-lg">{product.name}</h3>
        <p className="mt-1.5 text-center text-sm font-bold text-gray-800 sm:mt-2 sm:text-base">{formatRupiah(product.price)}</p>
        <div className="mt-auto pt-2 text-center"><AvailabilityBadge product={product} /></div>
      </div>
    </Link>
  );
}
