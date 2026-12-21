import { Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import { CartProvider } from "@/components/CartProvider";
import PWARegister from "@/components/PWARegister";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const description =
  "Soft cookies handmade dan hampers edisi terbatas dari Addict Bite Cookie. Pre-order dengan kuota terbatas.";

export const metadata = {
  ...(SITE_URL && { metadataBase: new URL(SITE_URL) }),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Soft Cookies & Hampers`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    siteName: SITE_NAME,
    title: SITE_NAME,
    description,
    locale: "id_ID",
    type: "website",
    images: ["/images/nav/JN1A3942.webp"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#C2410C",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} antialiased bg-orange-50 text-gray-900`}>
        <CartProvider>
          <AnnouncementBar />
          <Navbar />

          <main>{children}</main>

          <footer className="mt-12 bg-amber-900 py-6 text-white sm:mt-16">
            <div className="mx-auto max-w-7xl px-4 text-center text-sm">
              <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
            </div>
          </footer>
        </CartProvider>
        <PWARegister />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
