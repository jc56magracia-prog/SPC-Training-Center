export default function CoursesLoading() {
  return (
    <div
      className="catalog-page"
      role="status"
      aria-live="polite"
      aria-label="Loading courses"
    >
      <section className="catalog-hero">
        <div className="tech-grid" aria-hidden="true" />
        <div className="container-page catalog-hero-layout">
          <div>
            <div className="mb-4 h-6 w-36 animate-shimmer rounded-full bg-slate-800" />
            <div className="mb-4 h-14 max-w-lg animate-shimmer rounded-xl bg-slate-800" />
            <div className="h-5 max-w-md animate-shimmer rounded-lg bg-slate-800/70" />
          </div>
          <div className="catalog-hero-notes">
            {[...Array(3)].map((_, i) => (
              <span key={i} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="h-10 w-10 animate-shimmer rounded-lg bg-slate-800" />
                <div className="space-y-2">
                  <div className="h-4 w-24 animate-shimmer rounded bg-slate-800" />
                  <div className="h-3 w-32 animate-shimmer rounded bg-slate-800/70" />
                </div>
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page">
        <div className="mb-8 h-12 w-full animate-shimmer rounded-xl bg-slate-800/50" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60"
            >
              <div className="h-48 animate-shimmer bg-slate-800" />
              <div className="p-5">
                <div className="mb-2 h-5 w-20 animate-shimmer rounded-full bg-slate-800" />
                <div className="mb-3 h-6 w-3/4 animate-shimmer rounded-lg bg-slate-800" />
                <div className="space-y-2">
                  <div className="h-3 w-full animate-shimmer rounded bg-slate-800/70" />
                  <div className="h-3 w-4/5 animate-shimmer rounded bg-slate-800/70" />
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-8 w-24 animate-shimmer rounded-lg bg-slate-800" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading courses.</span>
    </div>
  )
}
