export default function ContactLoading() {
  return (
    <div
      className="container-page min-h-[70vh] py-16 lg:py-24"
      role="status"
      aria-live="polite"
      aria-label="Loading contact page"
    >
      <div className="mb-6 h-8 w-36 animate-shimmer rounded-full bg-slate-800" />
      <div className="mb-4 h-12 max-w-lg animate-shimmer rounded-xl bg-slate-800" />
      <div className="mb-10 h-5 max-w-md animate-shimmer rounded-lg bg-slate-800/70" />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <div className="h-10 w-10 animate-shimmer rounded-xl bg-slate-800" />
              <div className="space-y-2">
                <div className="h-4 w-28 animate-shimmer rounded bg-slate-800" />
                <div className="h-3 w-48 animate-shimmer rounded bg-slate-800/70" />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="space-y-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-24 animate-shimmer rounded bg-slate-800" />
                <div className="h-11 w-full animate-shimmer rounded-xl bg-slate-800/50" />
              </div>
            ))}
            <div className="h-12 w-32 animate-shimmer rounded-xl bg-slate-800" />
          </div>
        </div>
      </div>

      <span className="sr-only">Loading contact page.</span>
    </div>
  )
}
