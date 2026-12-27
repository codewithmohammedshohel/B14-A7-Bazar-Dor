"use client";

import { useState, useMemo } from "react";
import { Product } from "@/lib/api";
import ProductCard from "./ProductCard";

type SortKey = "default" | "low" | "high";

export default function AllProductsSection({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<SortKey>("default");

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "low") {
      list.sort((a, b) => a.today - b.today);
    } else if (sort === "high") {
      list.sort((a, b) => b.today - a.today);
    }
    // default: keep original order (by id as from API)
    return list;
  }, [products, sort]);

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
        <p className="text-sm text-gray-500">মোট {products.length}টি পণ্য</p>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-gray-600 font-medium">সাজান:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="select select-sm select-bordered bg-white border-gray-300 text-gray-800 focus:outline-none focus:border-[#1a6b3a]"
          >
            <option value="default">ডিফল্ট</option>
            <option value="low">দাম: কম থেকে বেশি</option>
            <option value="high">দাম: বেশি থেকে কম</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {sorted.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
