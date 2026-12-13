import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIVORA Hospitality Amenities | Premium Guest Amenities for Hotels & Resorts",
  description: "Based in Jaipur, India, NIVORA specializes in premium, customizable hospitality amenities including toiletries, dry amenities, food & beverage items, and personal care products. Enhancing every guest experience.",
  keywords: "hospitality amenities, hotel toiletries, guest amenities, NIVORA, Jaipur, custom branding, hotel supplies",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#faf8f5]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
