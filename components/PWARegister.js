'use client';

import { useEffect } from "react";

// Service worker hanya didaftarkan di production agar cache tidak mengganggu
// hot reload saat development. PWA tetap bisa diuji lewat `npm run build && npm run start`.
export default function PWARegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
        console.error("Pendaftaran service worker gagal:", error);
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
