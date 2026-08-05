export default function AdminLoading() {
  return (
    <div
      className="container-page min-h-[70vh] py-16"
      role="status"
      aria-live="polite"
      aria-label="Loading admin panel"
    >
      <div className="mb-8 h-10 w-48 animate-shimmer rounded-xl bg-slate-800" />
      <div className="mb-10 h-5 max-w-md animate-shimmer rounded-lg bg-slate-800/70" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div className="mb-3 h-4 w-20 animate-shimmer rounded bg-slate-800" />
            <div className="mb-2 h-8 w-28 animate-shimmer rounded-lg bg-slate-800" />
            <div className="h-3 w-32 animate-shimmer rounded bg-slate-800/70" />
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <div className="mb-4 h-6 w-40 animate-shimmer rounded-lg bg-slate-800" />
            <div className="space-y-3">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="flex items-center gap-4">
                  <div className="h-5 w-5 animate-shimmer rounded-full bg-slate-800" />
                  <div className="h-4 flex-1 animate-shimmer rounded bg-slate-800/70" />
                  <div className="h-4 w-20 animate-shimmer rounded bg-slate-800" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only">Loading admin panel.</span>
    </div>
  )
}
