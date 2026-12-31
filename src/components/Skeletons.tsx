export function LibrarySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading Before and After Interior Library"
      className="space-y-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 sm:p-8"
    >
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="dheera-skeleton h-9 w-28 rounded-full" />
        ))}
      </div>
      <div className="dheera-skeleton aspect-[16/9] w-full rounded-lg" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="dheera-skeleton h-20 rounded-md" />
        ))}
      </div>
    </div>
  );
}

export function EstimatorSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading Pune Interior Cost Estimator"
      className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-5">
        <div className="dheera-skeleton h-4 w-36 rounded" />
        <div className="mt-3 grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="dheera-skeleton h-1.5 rounded-full" />
          ))}
        </div>
      </div>
      <div className="space-y-4 p-6 sm:p-10">
        <div className="dheera-skeleton h-8 w-64 rounded" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="dheera-skeleton h-24 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}
