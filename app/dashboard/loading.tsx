export default function DashboardLoading() {
  return (
    <div
      className="container-page min-h-[70vh] py-16 lg:py-24"
      role="status"
      aria-live="polite"
      aria-label="Loading dashboard"
    >
      <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 h-6 w-32 animate-shimmer rounded-full bg-slate-800" />
          <div className="mb-3 h-10 w-64 animate-shimmer rounded-xl bg-slate-800" />
          <div className="h-5 w-80 animate-shimmer rounded-lg bg-slate-800/70" />
        </div>
        <div className="h-10 w-40 animate-shimmer rounded-xl bg-slate-800" />
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="h-4 w-20 animate-shimmer rounded bg-slate-800" />
                <div className="h-6 w-48 animate-shimmer rounded-lg bg-slate-800" />
              </div>
              <div className="h-6 w-16 animate-shimmer rounded-full bg-slate-800" />
            </div>
            <div className="mt-4 h-4 w-64 animate-shimmer rounded bg-slate-800/70" />
            <div className="mt-6 flex gap-3">
              <div className="h-9 w-32 animate-shimmer rounded-lg bg-slate-800" />
              <div className="h-9 w-28 animate-shimmer rounded-lg bg-slate-800" />
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only">Loading dashboard.</span>
    </div>
  )
}
