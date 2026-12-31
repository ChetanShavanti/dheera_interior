export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-6">
          <div className="dheera-skeleton h-7 w-52 rounded-full" />
          <div className="dheera-skeleton h-14 w-full max-w-lg rounded-md" />
          <div className="dheera-skeleton h-5 w-full max-w-md rounded" />
          <div className="flex gap-3 pt-2">
            <div className="dheera-skeleton h-12 w-48 rounded-md" />
            <div className="dheera-skeleton h-12 w-44 rounded-md" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="dheera-skeleton aspect-[16/10] w-full rounded-xl" />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="dheera-skeleton h-56 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
