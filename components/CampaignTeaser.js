import Link from "next/link";
import Image from "next/image";
import { getCurrentCampaign } from "@/lib/api/products";

// Teks & gambar berasal dari campaign.content (diatur di admin). Kosong = teks netral.
export default async function CampaignTeaser() {
  const campaign = await getCurrentCampaign().catch(() => null);
  if (!campaign) return null;
  const { headline, summary, ctaLabel, chips, teaserImage } = campaign.content;

  return (
    <section className="bg-[#FBF7F2] px-4 py-10 sm:px-6 sm:py-12 md:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-3xl bg-white p-5 shadow-sm sm:p-6 md:flex-row md:gap-8 md:p-10">
        <div className="flex-1">
          <p className="mb-2 text-xs uppercase tracking-widest text-[#3A5A40] sm:text-sm">{campaign.name}</p>
          <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">{headline || campaign.name}</h2>
          {summary && <p className="mb-4 text-sm text-gray-600 sm:text-base">{summary}</p>}

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 text-xs mb-6">
              {chips.map((chip) => (
                <span key={chip} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
                  {chip}
                </span>
              ))}
            </div>
          )}

          <Link
            href="/promo"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C9A24D] px-6 py-3 text-sm font-semibold text-gray-900 transition hover:brightness-95 sm:text-base"
          >
            {ctaLabel || "Lihat Koleksi"} →
          </Link>
        </div>

        {teaserImage && (
          <div className="relative w-full md:w-1/3 aspect-[4/3] rounded-2xl overflow-hidden bg-orange-100">
            <Image src={teaserImage} alt={campaign.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
