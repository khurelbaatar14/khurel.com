import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  // cyrillic-ext carries the Mongolian Ө and Ү.
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
  style: ["normal", "italic"],
});

const label = JetBrains_Mono({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-label",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khurel.com"),
  title: "Khurelbaatar Bat-Orshikh",
  description: "Building tech companies. Contributing to create a healthy startup ecosystem in Mongolia. Raising a child while learning how to.",
  openGraph: {
    siteName: "Khurelbaatar Bat-Orshikh",
    locale: "en_US",
    images: [{ url: "/photos/avatar.png" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${label.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        {children}
      </body>
      <GoogleAnalytics gaId="G-MNHP2PT5XP" />
      {/* Khurel's container, added 2026-12-30. It sends to a second GA4 property, G-V3JCXMWTP5. */}
      <GoogleTagManager gtmId="GTM-WFGZFZDG" />
    </html>
  );
}
