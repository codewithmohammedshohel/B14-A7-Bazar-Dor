import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#14532d] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🛒</span>
              <span className="text-2xl font-bold">বাজার দর</span>
            </div>
            <p className="text-white/80 text-sm max-w-sm">
              প্রয়োজনীয় পণ্যের দাম এক নজরে।
            </p>
            <div className="flex gap-4 mt-4 text-sm text-white/70">
              <Link href="/" className="hover:text-white">হোম</Link>
              <Link href="/#all-products" className="hover:text-white">সব পণ্য</Link>
              <Link href="/signin" className="hover:text-white">সাইন ইন</Link>
            </div>
          </div>
          <div className="md:text-right">
            <p className="text-white/70 text-sm max-w-xs md:ml-auto">
              সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।
            </p>
            <p className="text-white/40 text-xs mt-4">
              © {new Date().getFullYear()} বাজার দর। সর্বস্বত্ব সংরক্ষিত।
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
