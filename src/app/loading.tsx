export default function Loading() {
  return (
    <main>
      <section className="bg-[#f3f8f5] border-b border-green-100">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="skeleton h-7 w-36 rounded-full bg-green-100 mb-4"></div>
              <div className="skeleton h-10 w-3/4 mb-3 bg-gray-200"></div>
              <div className="skeleton h-10 w-1/2 mb-4 bg-gray-200"></div>
              <div className="skeleton h-4 w-full max-w-md mb-2 bg-gray-200"></div>
              <div className="skeleton h-4 w-2/3 max-w-md mb-6 bg-gray-200"></div>
              <div className="flex gap-3">
                <div className="skeleton h-12 w-40 bg-gray-200"></div>
                <div className="skeleton h-12 w-32 bg-gray-200"></div>
              </div>
            </div>
            <div className="bg-white rounded-3xl border border-green-100 p-6">
              <div className="skeleton h-5 w-32 mb-4 bg-gray-200"></div>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="skeleton h-10 w-10 rounded bg-gray-200"></div>
                    <div>
                      <div className="skeleton h-4 w-24 mb-1 bg-gray-200"></div>
                      <div className="skeleton h-3 w-16 bg-gray-200"></div>
                    </div>
                  </div>
                  <div className="skeleton h-5 w-14 bg-gray-200"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="skeleton h-8 w-56 mb-2 bg-gray-200"></div>
        <div className="skeleton h-4 w-72 mb-6 bg-gray-200"></div>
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
      </section>
      <p className="text-center text-gray-400 text-sm pb-8">Loading...</p>
    </main>
  );
}
