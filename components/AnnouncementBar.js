import Link from "next/link";
import { getCurrentCampaign } from "@/lib/api/products";

const fmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", timeZone: "UTC" });

export default async function AnnouncementBar() {
  // Layout ini dipakai semua halaman: kegagalan BE tidak boleh merusak seluruh situs.
  const campaign = await getCurrentCampaign().catch(() => null);
  if (!campaign) return null;

  const { announcementOpen, announcementClosed } = campaign.content;
  const text = campaign.isOpen
    ? announcementOpen || `${campaign.name}: Pre-Order dibuka sampai ${fmt.format(new Date(campaign.preorderEnd))} 🤍`
    : announcementClosed || `Terima kasih, ${campaign.name} sudah ditutup 🤍`;

  return (
    <div className="w-full bg-[#3A5A40] text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-4 py-1.5 text-center sm:py-2">
        <span className="hidden sm:inline" aria-hidden="true">🌙</span>
        <p className="leading-snug">{text}</p>
        <Link
          href="/promo"
          className="inline-flex min-h-8 shrink-0 items-center whitespace-nowrap rounded px-1.5 font-medium underline hover:opacity-80 focus-visible:outline-white"
        >
          Lihat →
        </Link>
      </div>
    </div>
  );
}
