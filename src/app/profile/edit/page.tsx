"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession, authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function EditProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session?.user?.name) {
      setName(session.user.name);
    }
  }, [session]);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/signin?callbackUrl=/profile/edit&reason=protected");
    }
  }, [isPending, session, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("নাম লিখুন");
      return;
    }
    setLoading(true);
    try {
      const { error } = await authClient.updateUser({ name: name.trim() });
      if (error) {
        toast.error(error.message || "আপডেট করা যায়নি");
      } else {
        toast.success("প্রোফাইল আপডেট হয়েছে");
        router.push("/profile");
        router.refresh();
      }
    } catch {
      toast.error("কিছু একটা সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="max-w-lg mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <div className="skeleton h-7 w-40 mb-6 bg-gray-200"></div>
          <div className="skeleton h-10 w-full mb-4 bg-gray-200"></div>
          <div className="skeleton h-10 w-32 bg-gray-200"></div>
        </div>
      </main>
    );
  }

  if (!session) return null;

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="max-w-lg mx-auto bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
        <div className="mb-6">
          <Link href="/profile" className="text-sm text-gray-500 hover:text-[#1a6b3a]">← প্রোফাইলে ফিরে যান</Link>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">প্রোফাইল আপডেট</h1>
          <p className="text-gray-500 text-sm mt-1">আপনার নাম পরিবর্তন করুন</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">নাম</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="আপনার নাম"
              className="input input-bordered w-full bg-white"
              required
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none"
            >
              {loading ? "আপডেট হচ্ছে..." : "আপডেট ইনফরমেশন"}
            </button>
            <Link href="/profile" className="btn btn-ghost">বাতিল</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
