import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "আমার প্রোফাইল | বাজার দর",
};

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signin?callbackUrl=/profile&reason=protected");
  }

  const user = session.user;

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="max-w-lg mx-auto bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">আমার প্রোফাইল</h1>

        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-[#e8f5ee] flex items-center justify-center text-2xl font-bold text-[#1a6b3a]">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-3 border-b border-gray-100">
            <span className="text-gray-500">নাম</span>
            <span className="font-medium text-gray-800">{user.name}</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-100">
            <span className="text-gray-500">ইমেইল</span>
            <span className="font-medium text-gray-800">{user.email}</span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href="/profile/edit"
            className="btn bg-[#1a6b3a] hover:bg-[#14532d] text-white border-none"
          >
            আপডেট করুন
          </Link>
          <Link href="/" className="btn btn-outline border-gray-300">
            হোমে ফিরুন
          </Link>
        </div>
      </div>
    </main>
  );
}
