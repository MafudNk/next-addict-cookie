"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/produk", label: "Produk" },
  { href: "/order", label: "Order" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-orange-200 bg-white px-4 text-sm font-semibold text-gray-800 transition-colors hover:bg-orange-50 active:bg-orange-100"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
        {open ? "Tutup" : "Menu"}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-black/20"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-50 border-t border-orange-100 bg-white px-4 pb-4 pt-2 shadow-lg"
          >
            <ul className="space-y-1">
              {LINKS.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors ${
                        active
                          ? "bg-orange-50 text-orange-800"
                          : "text-gray-800 hover:bg-orange-50 active:bg-orange-100"
                      }`}
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-orange-700">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
