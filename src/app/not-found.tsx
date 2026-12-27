import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-20 text-center">
      <p className="text-7xl mb-4">৪০৪</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">পেজটি পাওয়া যায়নি</h1>
      <p className="text-gray-500 mb-6 max-w-md mx-auto">
        আপনি যে পেজটি খুঁজছেন সেটা নেই বা সরিয়ে ফেলা হয়েছে।
      </p>
      <Link href="/" className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none">
        হোম পেজে ফিরে যান
      </Link>
    </main>
  );
}
