"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { useState } from "react";
import { todayBnDate } from "@/lib/utils";
import type { Category } from "@/lib/api";
import toast from "react-hot-toast";

export default function Navbar({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("সফলভাবে সাইন আউট হয়েছে");
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        {/* top row */}
        <div className="flex items-center justify-between py-3 gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🛒</span>
            <div className="leading-tight">
              <p className="text-xl font-bold text-[#1a6b3a]">বাজার দর</p>
              <p className="text-[11px] text-gray-500">{todayBnDate()}</p>
            </div>
          </Link>

          {/* desktop auth */}
          <div className="hidden md:flex items-center gap-2">
            {isPending ? (
              <div className="h-9 w-24 bg-gray-100 rounded animate-pulse" />
            ) : session?.user ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/profile"
                  className="text-sm text-gray-700 hover:text-[#1a6b3a] font-medium"
                >
                  {session.user.name || "প্রোফাইল"}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="btn btn-sm bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none"
                >
                  সাইন আউট
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/signin"
                  className="btn btn-sm btn-ghost text-gray-700"
                >
                  সাইন ইন
                </Link>
                <Link
                  href="/signup"
                  className="btn btn-sm bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none"
                >
                  সাইন আপ
                </Link>
              </>
            )}
          </div>

          {/* mobile menu button */}
          <button
            className="md:hidden btn btn-ghost btn-sm px-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="মেনু"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* category nav row */}
        <nav className="hidden md:flex items-center gap-1 pb-2 overflow-x-auto">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
              isActive("/") && pathname === "/"
                ? "bg-[#1a6b3a] text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            সব পণ্য
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
                isActive(`/category/${cat.slug}`)
                  ? "bg-[#1a6b3a] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.nameBn}
            </Link>
          ))}
        </nav>
      </div>

      {/* mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
          <Link href="/" onClick={() => setOpen(false)} className={`block px-3 py-2 rounded-lg text-sm ${pathname === "/" ? "bg-[#e8f5ee] text-[#1a6b3a] font-semibold" : "text-gray-700"}`}>সব পণ্য</Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm ${pathname === `/category/${cat.slug}` ? "bg-[#e8f5ee] text-[#1a6b3a] font-semibold" : "text-gray-700"}`}
            >
              {cat.icon} {cat.nameBn}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 flex gap-2">
            {session?.user ? (
              <>
                <Link href="/profile" onClick={() => setOpen(false)} className="btn btn-sm btn-outline flex-1">প্রোফাইল</Link>
                <button onClick={handleSignOut} className="btn btn-sm bg-[#1a6b3a] text-white border-none flex-1">সাইন আউট</button>
              </>
            ) : (
              <>
                <Link href="/signin" onClick={() => setOpen(false)} className="btn btn-sm btn-outline flex-1">সাইন ইন</Link>
                <Link href="/signup" onClick={() => setOpen(false)} className="btn btn-sm bg-[#1a6b3a] text-white border-none flex-1">সাইন আপ</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
