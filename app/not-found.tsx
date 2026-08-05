import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="page-hero flex min-h-[70vh] items-center">
      <div className="grid-pan absolute inset-0 bg-tech-grid bg-size-[40px_40px] opacity-25" />
      <div className="container-page relative">
        <div className="panel scale-in mx-auto max-w-2xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="section-badge mx-auto mt-6">Error 404</p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            This learning path was not found.
          </h1>
          <p className="mx-auto mt-5 max-w-lg leading-7 text-slate-400">
            The page may have moved, or the requested course is no longer in the
            catalog.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/courses" className="primary-button">
              Browse courses
            </Link>
            <Link href="/" className="secondary-button">
              Return home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
