import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getProductByIdOrSlug } from "@/lib/api";
import { formatPrice, toBanglaNum, unitLabel, unitShort, getChangeText, changeColor } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductByIdOrSlug(slug);
  if (!product) return { title: "পণ্য পাওয়া যায়নি | বাজার দর" };
  return {
    title: `${product.nameBn} - আজকের দাম | বাজার দর`,
    description: `${product.nameBn} এর আজকের বাজার দর, সর্বনিম্ন ও সর্বোচ্চ মূল্য দেখুন।`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect(`/signin?callbackUrl=/product/${slug}&reason=protected`);
  }

  const product = await getProductByIdOrSlug(slug);

  if (!product) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-6xl mb-4">🔍</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">পণ্য পাওয়া যায়নি</h1>
        <p className="text-gray-500 mb-6">আপনি যে পণ্যটি খুঁজছেন তা খুঁজে পাওয়া যায়নি।</p>
        <Link href="/" className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none">
          হোম পেজে ফিরে যান
        </Link>
      </main>
    );
  }

  const p = product;
  const prices = p.markets.map((m) => m.min).concat(p.markets.map((m) => m.max));
  const minPrice = Math.min(...p.markets.map((m) => m.min));
  const maxPrice = Math.max(...p.markets.map((m) => m.max));
  const avgPrice = Math.round(
    p.markets.reduce((sum, m) => sum + (m.min + m.max) / 2, 0) / p.markets.length
  );
  const badge = getChangeText(p.change.dir, p.change.pct);
  const badgeColor = changeColor(p.change.dir, p.change.pct);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#1a6b3a]">হোম</Link>
        <span className="mx-2">/</span>
        <Link href={`/category/${p.category}`} className="hover:text-[#1a6b3a]">{p.categoryNameBn}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{p.nameBn}</span>
      </div>

      {/* Top summary */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="h-20 w-20 rounded-2xl bg-[#f3f8f5] flex items-center justify-center text-5xl shrink-0">
              {p.image}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{p.nameBn}</h1>
              <p className="text-gray-500 mt-1">
                দেশের বিভিন্ন বাজারে {p.nameBn} এর আজকের খুচরা দাম।
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#e8f5ee] text-[#1a6b3a] text-xs font-medium">
                  {p.categoryIcon} {p.categoryNameBn}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
                  {unitLabel(p.unit)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#f9faf8] border border-gray-100 rounded-xl p-4 min-w-[220px]">
            <p className="text-xs text-gray-500 mb-1">আজকের দাম</p>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-bold text-[#1a6b3a]">{formatPrice(p.today)}</p>
              <p className="text-gray-600 mb-1">টাকা / {unitShort(p.unit)}</p>
            </div>
            <div className="mt-2">
              <span className={`inline-flex text-xs font-semibold px-2 py-1 rounded-full ${badgeColor}`}>
                {badge} গতকালের তুলনায়
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Price summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">সর্বনিম্ন দাম</p>
          <p className="text-2xl font-bold text-green-700 mt-1">{formatPrice(minPrice)} <span className="text-base font-medium text-gray-500">টাকা</span></p>
          <p className="text-xs text-gray-400 mt-1">সব বাজারের মধ্যে</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">সর্বোচ্চ দাম</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{formatPrice(maxPrice)} <span className="text-base font-medium text-gray-500">টাকা</span></p>
          <p className="text-xs text-gray-400 mt-1">সব বাজারের মধ্যে</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">গড় দাম</p>
          <p className="text-2xl font-bold text-[#1a6b3a] mt-1">{formatPrice(avgPrice)} <span className="text-base font-medium text-gray-500">টাকা</span></p>
          <p className="text-xs text-gray-400 mt-1">সব বাজারের গড়</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Market-wise prices */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">বাজারভিত্তিক আজকের দাম</h2>
            <p className="text-sm text-gray-500">বিভিন্ন বাজারে {p.nameBn} এর সর্বনিম্ন ও সর্বোচ্চ দাম</p>
          </div>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="text-gray-600 text-sm bg-gray-50">
                  <th className="font-medium">বাজার</th>
                  <th className="font-medium">বিভাগ</th>
                  <th className="font-medium text-right">সর্বনিম্ন</th>
                  <th className="font-medium text-right">সর্বোচ্চ</th>
                </tr>
              </thead>
              <tbody>
                {p.markets.map((m, idx) => (
                  <tr key={`${m.market}-${idx}`} className="border-b border-gray-50 last:border-0">
                    <td className="text-gray-800">{m.market}</td>
                    <td className="text-gray-500 text-sm">{m.division}</td>
                    <td className="text-right font-medium text-green-700">{formatPrice(m.min)} ৳</td>
                    <td className="text-right font-medium text-red-600">{formatPrice(m.max)} ৳</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side summary */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">দামের সারসংক্ষেপ</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">আজকের দাম</span>
                <span className="font-semibold text-gray-900">{formatPrice(p.today)} ৳</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">গতকালের দাম</span>
                <span className="font-medium text-gray-800">{formatPrice(p.yesterday)} ৳</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">গত সপ্তাহ</span>
                <span className="font-medium text-gray-800">{formatPrice(p.lastWeek)} ৳</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">গত মাস</span>
                <span className="font-medium text-gray-800">{formatPrice(p.lastMonth)} ৳</span>
              </div>
            </div>
          </div>

          <div className="bg-[#f3f8f5] rounded-2xl border border-green-100 p-5">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-[#1a6b3a]">নোট:</span> দেখানো দামগুলো বিভিন্ন বাজার থেকে সংগৃহীত। এলাকার ভিত্তিতে দাম কিছুটা কম-বেশি হতে পারে।
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
