import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { ProductJsonLd } from "@/components/seo/ProductJsonLd";
import { Providers } from "@/components/layout/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "vietnamese"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://roxlab.home"),
  title: "RoxLab Home — Vietnamese Smart Speaker with Bilingual AI Assistant",
  description:
    "RoxLab Home is the premium Vietnamese smart speaker with native Vietnamese voice assistant, English AI, multiple voice personalities, and smart home control. The AI home assistant built for Vietnamese homes.",
  keywords: [
    "Vietnamese Smart Speaker",
    "AI Speaker Vietnam",
    "Smart Home Speaker",
    "Voice Assistant Vietnam",
    "Vietnamese Voice Assistant",
    "Bilingual AI Assistant",
    "Smart Speaker With Vietnamese Language",
    "AI Home Assistant",
    "RoxLab Home",
    "premium audio",
    "smart home Vietnam",
  ],
  authors: [{ name: "RoxLab" }],
  creator: "RoxLab",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    url: "https://roxlab.home",
    siteName: "RoxLab Home",
    title: "RoxLab Home — Vietnamese Smart Speaker with Bilingual AI",
    description:
      "Speak naturally in Vietnamese or English. Premium smart home speaker with native Vietnamese voice assistant and beautiful human-like voices.",
    images: [
      {
        url: "/images/product-hero.png",
        width: 1024,
        height: 683,
        alt: "RoxLab Home Vietnamese Smart Speaker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RoxLab Home — Vietnamese Smart Speaker",
    description:
      "Native Vietnamese voice assistant, bilingual AI, and premium audio — built for Vietnamese homes.",
    images: ["/images/product-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${manrope.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased bg-deep-black">
        <ProductJsonLd />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
