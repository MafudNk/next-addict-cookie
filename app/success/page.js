import Link from "next/link";
import WhatsAppConfirm from "./WhatsAppConfirm";

export const metadata = { title: "Pesanan Diterima" };

export default function SuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border bg-white p-6 text-center shadow-lg sm:p-8">
        <h1 className="mb-4 text-xl font-bold text-orange-800 sm:text-2xl">🎉 Terima Kasih!</h1>
        <p className="mb-6 text-sm text-gray-700 sm:text-base">
          Pesanan kamu sudah diterima. Tim kami akan segera menghubungi kamu untuk konfirmasi selanjutnya.
        </p>

        <WhatsAppConfirm />

        <Link href="/" className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800 sm:w-auto sm:text-base">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
