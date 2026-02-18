import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SmoothScroll from "@/components/ui/SmoothScroll";
import "./globals.css";

/* ===========================
   Font Configuration
   =========================== */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

/* ===========================
   SEO Metadata
   =========================== */
export const metadata: Metadata = {
  title: "Capsule — The Future of Wellness",
  description:
    "Precision-engineered wellness capsules designed for optimal bioavailability. Experience the next generation of health supplementation.",
  keywords: ["capsule", "wellness", "health", "supplements", "bioavailability"],
  openGraph: {
    title: "Capsule — The Future of Wellness",
    description:
      "Precision-engineered wellness capsules. Pure inside, perfect outside.",
    type: "website",
  },
};

/* ===========================
   Root Layout
   =========================== */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable} antialiased selection:bg-black selection:text-white`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
