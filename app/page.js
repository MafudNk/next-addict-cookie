import Image from "next/image";
import CampaignTeaser from "@/components/CampaignTeaser";
import HeroCarousel from "@/components/home/HeroCarousel";
import ProductCarousel from "@/components/home/ProductCarousel";
import { getProducts } from "@/lib/api/products";

const HERO_IMAGES = [
  "/images/nav/JN1A3942.webp",
  "/images/nav/JN1A3943.webp",
  "/images/nav/JN1A3935_new.webp",
  "/images/nav/JN1A3958.webp",
];

export default async function HomePage() {
  const softCookies = await getProducts({ category: "soft" });

  return (
    <>
      <HeroCarousel images={HERO_IMAGES} />
      <section className="relative overflow-hidden bg-orange-50 px-4 py-10 sm:px-6 sm:py-14 md:py-20">
        <div className="absolute -left-20 -top-20 -z-10 size-[320px] animate-blob opacity-40 mix-blend-multiply blur-sm sm:size-[420px] md:size-[500px]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path
              fill="#F59E0B"
              d="M41.6,-65.5C53.9,-56.1,63.7,-44.1,66.9,-30.9C70.2,-17.7,66.9,-3.4,63.5,11.8C60.1,27.1,56.5,43.2,46.4,53.3C36.2,63.4,19.6,67.5,2.9,64.1C-13.8,60.7,-27.5,49.8,-36.2,38C-44.8,26.2,-48.3,13.6,-52.6,-1.1C-56.9,-15.8,-62,-31.6,-56.6,-43.6C-51.1,-55.5,-35.1,-63.6,-19.1,-69C-3,-74.5,13.1,-77.2,27.1,-72.5C41.2,-67.8,54.4,-55,41.6,-65.5Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-5 px-2 sm:px-6 md:grid-cols-2 md:px-10">
          <Image src="/images/logo_baru_2-removebg-preview.png" alt="Addict Bite Cookie" width={400} height={200} className="mx-auto h-auto w-full max-w-xs sm:max-w-sm md:max-w-full" />
          <div className="text-base leading-relaxed text-gray-600 sm:text-lg">
            <div>
              Bukan sekadar camilan— <br />
              ini adalah pengalaman rasa yang bikin nagih dari gigitan pertama. <br /><br />
              Dibuat dengan bahan premium dan dipanggang dengan cinta, setiap
              cookie punya tekstur soft &amp; chewy yang meleleh di mulut, dengan
              rasa manis pas yang bikin kamu pengen lagi dan lagi.
            </div>
          </div>
        </div>
        <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 items-center gap-5 px-2 sm:mt-8 sm:px-6">
          <div className="text-center text-lg leading-relaxed text-gray-600 sm:text-xl md:text-2xl">
            <strong>-Where Every Bite Becomes an Addiction-</strong>
          </div>
        </div>
      </section>
      <CampaignTeaser />
      <ProductCarousel products={softCookies} />
    </>
  );
}
