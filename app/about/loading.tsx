export default function AboutLoading() {
  return (
    <div
      className="overflow-hidden bg-slate-950"
      role="status"
      aria-live="polite"
      aria-label="Loading about page"
    >
      <section className="tech-scan relative isolate overflow-hidden border-b border-slate-800/80 py-20 sm:py-24 lg:py-28">
        <div className="grid-pan pointer-events-none absolute inset-0 bg-tech-grid bg-size-[40px_40px] opacity-25" />
        <div className="glow-pulse pointer-events-none absolute inset-x-0 top-0 mx-auto h-130 w-180 rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="container-page relative grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-4 h-8 w-48 animate-shimmer rounded-full bg-slate-800" />
            <div className="mb-4 h-14 max-w-2xl animate-shimmer rounded-xl bg-slate-800" />
            <div className="mb-3 h-5 max-w-xl animate-shimmer rounded-lg bg-slate-800/70" />
            <div className="mb-8 h-5 max-w-lg animate-shimmer rounded-lg bg-slate-800/70" />
            <div className="flex gap-4">
              <div className="h-12 w-40 animate-shimmer rounded-xl bg-slate-800" />
              <div className="h-12 w-40 animate-shimmer rounded-xl bg-slate-800" />
            </div>
          </div>
          <div className="relative">
            <div className="aspect-4/3 animate-shimmer rounded-2xl border border-slate-800 bg-slate-800" />
          </div>
        </div>
      </section>

      <section className="container-page relative py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6"
            >
              <div className="mb-4 h-12 w-12 animate-shimmer rounded-xl bg-slate-800" />
              <div className="mb-3 h-6 w-32 animate-shimmer rounded-lg bg-slate-800" />
              <div className="space-y-2">
                <div className="h-3 w-full animate-shimmer rounded bg-slate-800/70" />
                <div className="h-3 w-3/4 animate-shimmer rounded bg-slate-800/70" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <span className="sr-only">Loading about page.</span>
    </div>
  )
}
