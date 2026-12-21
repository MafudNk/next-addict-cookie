import Link from "next/link";

export const metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <div className="w-full rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-4xl" aria-hidden="true">🍪</p>
        <h1 className="mt-3 text-xl font-bold text-gray-900 sm:text-2xl">Kamu sedang offline</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Koneksi internet terputus. Halaman yang pernah dibuka masih bisa dilihat, tetapi
          katalog dan pesanan terbaru perlu koneksi untuk dimuat.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Coba muat ulang
        </Link>
      </div>
    </section>
  );
}
