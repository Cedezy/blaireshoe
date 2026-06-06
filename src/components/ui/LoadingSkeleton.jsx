export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-800">
      <div className="mb-4 aspect-square rounded-xl bg-gray-200 dark:bg-slate-700" />
      <div className="mb-2 h-4 w-3/4 rounded bg-gray-200 dark:bg-slate-700" />
      <div className="mb-3 h-3 w-1/2 rounded bg-gray-200 dark:bg-slate-700" />
      <div className="mb-3 h-3 w-1/3 rounded bg-gray-200 dark:bg-slate-700" />
      <div className="h-10 rounded-xl bg-gray-200 dark:bg-slate-700" />
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 h-8 w-48 animate-pulse rounded bg-gray-200 dark:bg-slate-700" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
