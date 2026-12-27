import Link from "next/link";
import { Product } from "@/lib/api";
import { formatPrice, unitLabel, getChangeText, changeColor } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const p = product;
  const badge = getChangeText(p.change.dir, p.change.pct);
  const badgeColor = changeColor(p.change.dir, p.change.pct);

  return (
    <Link
      href={`/product/${p.slug}`}
      className="group block bg-white rounded-2xl border border-gray-200 hover:border-[#1a6b3a]/40 hover:shadow-md transition overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="h-14 w-14 rounded-xl bg-[#f3f8f5] flex items-center justify-center text-3xl shrink-0">
            {p.image}
          </div>
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeColor}`}>
            {badge}
          </span>
        </div>

        <div className="mt-3">
          <h3 className="font-semibold text-gray-900 group-hover:text-[#1a6b3a] transition line-clamp-1">
            {p.nameBn}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{unitLabel(p.unit)}</p>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-[11px] text-gray-500">আজকের দাম</p>
            <p className="text-lg font-bold text-[#1a6b3a]">
              {formatPrice(p.today)} <span className="text-sm font-medium text-gray-600">টাকা</span>
            </p>
          </div>
          <span className="text-xs text-gray-400 group-hover:text-[#1a6b3a] transition">
            বিস্তারিত →
          </span>
        </div>
      </div>
    </Link>
  );
}
