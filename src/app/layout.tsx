import type { Metadata } from "next";
import { Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PriceTicker from "@/components/PriceTicker";
import { Toaster } from "react-hot-toast";
import { getCategories, getProducts } from "@/lib/api";

const bangla = Noto_Sans_Bengali({
  variable: "--font-bangla",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "বাজার দর | প্রতিদিনের নিত্যপণ্যের দাম",
  description: "বাংলাদেশের বিভিন্ন বাজারের নিত্যপণ্যের দৈনিক দাম দেখুন। চাল, ডাল, তেল, সবজি, মাছ, মাংস সহ সব পণ্যের আপডেট মূল্য।",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <html lang="bn" className={`${bangla.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar categories={categories} />
        <PriceTicker products={products} />
        <div className="flex-1">{children}</div>
        <Footer />
        <Toaster
          position="top-center"
          toastOptions={{
            style: { fontSize: "14px" },
          }}
        />
      </body>
    </html>
  );
}
