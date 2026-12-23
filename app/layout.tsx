import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spectral = localFont({ src: "./fonts/spectral-latin-800-normal.woff2", weight: "800", variable: "--spectral", display: "swap" });
const work = localFont({ src: "./fonts/work-sans-latin-wght-normal.woff2", weight: "100 900", variable: "--work", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#5A1725" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spectral.variable} ${work.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
