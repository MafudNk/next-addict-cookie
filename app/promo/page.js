import Link from "next/link";
import CategoryCards from "@/components/CategoryCards";
import Notice from "@/components/Notice";
import { getCurrentCampaign } from "@/lib/api/products";
const fmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const metadata = { title: "Promo" };

export default async function CampaignLanding() {
  const campaign = await getCurrentCampaign().catch(() => null);
  const isOpen = campaign?.isOpen ?? false;

  return (
    <main className="bg-[#FBF7F2] text-[#2E2E2E]">

      {/* HERO */}
      <section className="px-4 py-12 text-center sm:px-6 sm:py-16 md:py-20">
        <p className="mb-3 text-xs uppercase tracking-widest text-[#3A5A40] sm:text-sm">
          {campaign?.name ?? "Koleksi Spesial"}
        </p>
        <h1 className="mb-5 text-2xl font-bold leading-tight sm:mb-6 sm:text-3xl md:text-5xl">
          {campaign?.content.headline || campaign?.name || "Koleksi Spesial"}
        </h1>
        {campaign?.content.summary && (
          <p className="mx-auto mb-7 max-w-xl text-sm text-gray-600 sm:mb-8 sm:text-base">{campaign.content.summary}</p>
        )}

        <Link
          href="#kategori"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C9A24D] px-7 py-3 text-sm font-semibold text-gray-900 transition hover:brightness-95 sm:px-8 sm:text-base"
        >
          {campaign?.content.ctaLabel || "Lihat Koleksi"}
        </Link>
      </section>

      {/* HIGHLIGHT */}
      <section className="bg-[#EFE6D8] px-4 py-10 sm:px-6 sm:py-14">
        <Notice />
      </section>

      {/* KATEGORI */}
      <section id="kategori" className="scroll-mt-24">
        <CategoryCards />
      </section>

      {/* URGENCY */}
      <section className="bg-[#3A5A40] px-4 py-12 text-center text-white sm:px-6 sm:py-16">
        {isOpen ? (
          <>
            <h3 className="mb-3 text-xl font-semibold sm:text-2xl">Pre-Order Dibuka Terbatas</h3>
            <p className="mb-6 text-sm opacity-90 sm:text-base">
              Produksi dibatasi untuk menjaga kualitas. Pre-order sampai {fmt.format(new Date(campaign.preorderEnd))}.
            </p>
            <Link
              href="/order"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C9A24D] px-7 py-3 text-sm font-semibold text-gray-900 transition hover:brightness-95 sm:px-8 sm:text-base"
            >
              Pesan Sekarang
            </Link>
          </>
        ) : (
          <>
            <h3 className="mb-3 text-xl font-semibold sm:text-2xl">Pre-Order Ditutup</h3>
            <p className="text-sm opacity-90 sm:text-base">
              {campaign
                ? `Pre-order ${campaign.name} berlangsung ${fmt.format(new Date(campaign.preorderStart))} – ${fmt.format(new Date(campaign.preorderEnd))}. Terima kasih atas antusiasmenya 🤍`
                : "Pre-order sedang ditutup. Terima kasih atas antusiasmenya 🤍"}
            </p>
          </>
        )}
      </section>

    </main>
  );
}