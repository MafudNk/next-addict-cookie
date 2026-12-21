'use client';

import ProductImage from "@/components/ProductImage";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function ProductCarousel({ products }) {
  return (
    <Swiper
      className="bg-orange-50 pb-10"
      modules={[Autoplay, Pagination]}
      pagination={{ clickable: true }}
      loop
      centeredSlides
      autoplay={{ delay: 3000 }}
      spaceBetween={16}
      slidesPerView={1.35}
      breakpoints={{ 480: { spaceBetween: 24, slidesPerView: 2 }, 640: { slidesPerView: 2.5 }, 1024: { slidesPerView: 4 } }}
      style={{ paddingBottom: "40px" }}
    >
      {products.map((p) => (
        <SwiperSlide key={p.id} className="flex flex-col items-center">
          <Link href={`/produk/${p.slug}`}>
            <ProductImage src={p.thumbnail} alt={p.name} width={300} height={300} sizes="(min-width:1024px) 25vw, (min-width:480px) 45vw, 70vw" className="h-auto w-full max-w-[260px]" />
            <p className="mt-2 text-center text-sm text-gray-900 sm:text-base">{p.name}</p>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
