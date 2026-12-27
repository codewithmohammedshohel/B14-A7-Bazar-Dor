export default function Loading() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-6">
        <div className="skeleton h-4 w-32 mb-4 bg-gray-200"></div>
        <div className="flex items-center gap-3">
          <div className="skeleton h-12 w-12 rounded-xl bg-gray-200"></div>
          <div>
            <div className="skeleton h-8 w-40 mb-2 bg-gray-200"></div>
            <div className="skeleton h-4 w-64 bg-gray-200"></div>
          </div>
        </div>
      </div>
      <div className="flex justify-between mb-5">
        <div className="skeleton h-4 w-20 bg-gray-200"></div>
        <div className="skeleton h-8 w-40 bg-gray-200"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-200 p-4">
            <div className="flex justify-between">
              <div className="skeleton h-14 w-14 rounded-xl bg-gray-200"></div>
              <div className="skeleton h-6 w-16 rounded-full bg-gray-200"></div>
            </div>
            <div className="skeleton h-5 w-32 mt-4 bg-gray-200"></div>
            <div className="skeleton h-3 w-20 mt-2 bg-gray-200"></div>
            <div className="skeleton h-7 w-24 mt-5 bg-gray-200"></div>
          </div>
        ))}
      </div>
      <p className="text-center text-gray-400 text-sm mt-6">Loading...</p>
    </main>
  );
}
