import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-orange-100/80 bg-white pt-[env(safe-area-inset-top)] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 md:py-3">
        <Link href="/" aria-label="Addict Bite Cookie — Beranda" className="inline-flex shrink-0 items-center">
          <Image
            src="/images/logo_baru_2.jpg"
            width={56}
            height={56}
            alt="Addict Bite Cookie"
            priority
            className="size-11 rounded-full object-cover sm:size-12 md:size-14"
          />
        </Link>

        <ul className="hidden items-center gap-8 text-base font-semibold text-black md:flex">
          <li>
            <Link href="/produk" className="rounded-md px-1 py-2 transition-colors hover:text-orange-800">
              Produk
            </Link>
          </li>
          <li>
            <Link href="/order" className="rounded-md px-1 py-2 transition-colors hover:text-orange-800">
              Order
            </Link>
          </li>
        </ul>

        <MobileMenu />
      </div>
    </nav>
  );
}
