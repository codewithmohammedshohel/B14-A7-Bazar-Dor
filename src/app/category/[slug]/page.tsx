import Link from "next/link";
import { getCategories, getCategoryBySlug, getProductsByCategory } from "@/lib/api";
import CategoryProducts from "@/components/CategoryProducts";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) return { title: "ক্যাটাগরি পাওয়া যায়নি | বাজার দর" };
  return {
    title: `${cat.nameBn} - আজকের দাম | বাজার দর`,
    description: `${cat.nameBn} পণ্যের আজকের বাজার দর দেখুন।`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [category, products, allCategories] = await Promise.all([
    getCategoryBySlug(slug),
    getProductsByCategory(slug),
    getCategories(),
  ]);

  if (!category) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-6xl mb-4">🔍</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ক্যাটাগরি পাওয়া যায়নি</h1>
        <p className="text-gray-500 mb-6">আপনি যে ক্যাটাগরিটি খুঁজছেন তা নেই বা সরানো হয়েছে।</p>
        <Link href="/" className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none">
          হোম পেজে ফিরে যান
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-6">
        <div className="text-sm text-gray-500 mb-3">
          <Link href="/" className="hover:text-[#1a6b3a]">হোম</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{category.nameBn}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{category.icon}</span>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{category.nameBn}</h1>
            <p className="text-gray-500 text-sm mt-1">এই ক্যাটাগরির সব পণ্যের আজকের বাজার দর</p>
          </div>
        </div>
      </div>

      {/* other category quick links */}
      <div className="flex flex-wrap gap-2 mb-6">
        {allCategories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              c.slug === slug
                ? "bg-[#1a6b3a] text-white border-[#1a6b3a]"
                : "bg-white text-gray-600 border-gray-200 hover:border-[#1a6b3a]/40"
            }`}
          >
            {c.icon} {c.nameBn}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
          <p className="text-5xl mb-4">📦</p>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">এই ক্যাটাগরিতে কোনো পণ্য নেই</h2>
          <p className="text-gray-500 mb-6">পরে আবার চেষ্টা করুন।</p>
          <Link href="/" className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none">
            হোম পেজে ফিরে যান
          </Link>
        </div>
      ) : (
        <CategoryProducts products={products} />
      )}
    </main>
  );
}
