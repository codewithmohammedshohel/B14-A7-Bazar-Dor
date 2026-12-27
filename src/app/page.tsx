import Link from "next/link";
import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import AllProductsSection from "@/components/AllProductsSection";

export const revalidate = 300;

export default async function Home() {
  const products = await getProducts();

  const risers = [...products]
    .filter((p) => p.change.dir === "up")
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  const fallers = [...products]
    .filter((p) => p.change.dir === "down")
    .sort((a, b) => a.change.pct - b.change.pct)
    .slice(0, 6);

  return (
    <main>
      {/* Hero / Banner */}
      <section className="bg-[#f3f8f5] border-b border-green-100">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#1a6b3a] bg-white border border-green-200 rounded-full px-3 py-1 mb-4">
                <span className="h-2 w-2 rounded-full bg-green-500 inline-block"></span>
                প্রতিদিনের আপডেট
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                নিত্যপণ্যের <span className="text-[#1a6b3a]">সঠিক দাম</span>
                <br />
                এক নজরে দেখুন
              </h1>
              <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-lg">
                দেশের বিভিন্ন বাজারের প্রতিদিনের পণ্যের দাম তুলনা করুন। কোন পণ্যের দাম বাড়ছে আর কোনটা কমছে—সব জানুন এক জায়গায়।
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#all-products"
                  className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none px-6"
                >
                  আজকের দাম দেখুন
                </a>
                <Link
                  href="/category/sobji"
                  className="btn btn-outline border-[#1a6b3a] text-[#1a6b3a] hover:bg-[#1a6b3a] hover:text-white"
                >
                  সবজি বাজার
                </Link>
              </div>
              <div className="mt-8 flex gap-6 text-sm text-gray-600">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{products.length}+</p>
                  <p>পণ্য</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">৮টি</p>
                  <p>ক্যাটাগরি</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">১২+</p>
                  <p>বাজার</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl border border-green-100 shadow-sm p-6 md:p-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold text-gray-800">আজকের বাজার দর</p>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">লাইভ</span>
                </div>
                <div className="space-y-3">
                  {products.slice(0, 5).map((p) => (
                    <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{p.image}</span>
                        <div>
                          <p className="text-sm font-medium text-gray-800">{p.nameBn}</p>
                          <p className="text-[11px] text-gray-500">প্রতি {p.unit === "kg" ? "কেজি" : p.unit === "litre" ? "লিটার" : p.unit === "dozen" ? "ডজন" : "পিস"}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{p.today} ৳</p>
                        <p className={`text-[11px] ${p.change.dir === "up" ? "text-red-500" : p.change.dir === "down" ? "text-green-600" : "text-gray-400"}`}>
                          {p.change.dir === "up" ? "▲" : p.change.dir === "down" ? "▼" : "—"} {Math.abs(p.change.pct)}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -z-10 -top-4 -right-4 h-full w-full rounded-3xl bg-green-100/60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section A: Risers */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-medium text-red-600 mb-1">দামের আপডেট</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              আজ দাম বেড়েছে <span className="text-red-500">▲</span>
            </h2>
            <p className="text-gray-500 mt-1 text-sm">যেসব পণ্যের দাম আজ সবচেয়ে বেশি বেড়েছে</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {risers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Section B: Fallers */}
      <section className="bg-[#f9faf8] border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-medium text-green-700 mb-1">দামের আপডেট</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                আজ দাম কমেছে <span className="text-green-600">▼</span>
              </h2>
              <p className="text-gray-500 mt-1 text-sm">যেসব পণ্যের দাম আজ কমেছে</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {fallers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Section C: All products */}
      <section id="all-products" className="max-w-6xl mx-auto px-4 py-12 scroll-mt-28">
        <div className="mb-6">
          <p className="text-sm font-medium text-[#1a6b3a] mb-1">সব ক্যাটাগরি</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">সব পণ্য</h2>
          <p className="text-gray-500 mt-1 text-sm">আজকের সব পণ্যের বাজার দর একসাথে দেখুন</p>
        </div>
        <AllProductsSection products={products} />
      </section>
    </main>
  );
}
