import { Product } from "@/lib/api";
import { formatPrice, unitShort, getChangeText } from "@/lib/utils";

export default function PriceTicker({ products }: { products: Product[] }) {
  // pick a mix of products for ticker
  const items = products.length > 0 ? products : [];
  const doubled = [...items, ...items];

  return (
    <div className="bg-[#14532d] text-white text-sm overflow-hidden border-b border-[#0f3d21]">
      <div className="ticker-track py-2">
        {doubled.map((p, i) => {
          const up = p.change.dir === "up";
          const down = p.change.dir === "down";
          const color = up ? "text-red-300" : down ? "text-green-300" : "text-gray-300";
          return (
            <span key={`${p.id}-${i}`} className="inline-flex items-center gap-1.5 px-5 whitespace-nowrap">
              <span>{p.image}</span>
              <span className="text-white/90">{p.nameBn}</span>
              <span className="font-semibold text-amber-300">{formatPrice(p.today)} টাকা/{unitShort(p.unit)}</span>
              <span className={color}>{getChangeText(p.change.dir, p.change.pct)}</span>
              <span className="text-white/30 ml-3">|</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
