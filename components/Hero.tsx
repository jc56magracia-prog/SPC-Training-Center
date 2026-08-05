
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CircleCheckBig, TrendingUp, Users } from "lucide-react"

const statistics = [
  ["5,000+", "Learners"],
  ["6", "Programs"],
  ["95%", "Completion"],
] as const

export default function Hero() {
  return (
    <section className="hero-entrance relative isolate overflow-hidden border-b border-slate-800 bg-slate-950">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="grid-pan absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[52px_52px] mask-[linear-gradient(to_bottom,black,transparent_90%)]" />

        <div className="glow-pulse absolute -left-52 -top-52 h-168 w-2xl rounded-full bg-cyan-500/15 blur-[140px]" />

        <div className="glow-pulse delay-long absolute -right-52 top-[18%] h-160 w-160 rounded-full bg-blue-600/15 blur-[150px]" />

        <div className="rotate-slow absolute left-[8%] top-[12%] h-72 w-72 rounded-full border border-cyan-300/10">
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(255,255,255,0.9)]" />
        </div>

        <div className="rotate-slow-reverse absolute bottom-[8%] right-[6%] h-96 w-96 rounded-full border border-blue-300/10">
          <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-blue-300 shadow-[0_0_16px_rgba(255,255,255,0.8)]" />
        </div>

        <div className="float absolute left-[14%] top-[32%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(255,255,255,0.9)]" />

        <div className="float delay-long absolute right-[18%] top-[24%] h-1 w-1 rounded-full bg-blue-300 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />

        <div className="float delay-5 absolute bottom-[20%] left-[45%] h-1 w-1 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />

        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/50 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-cyan-300/20 to-transparent" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] w-[min(100%-2rem,80rem)] items-center gap-16 py-16 sm:w-[min(100%-3rem,80rem)] sm:py-20 lg:grid-cols-[1fr_0.95fr]">
        <div className="relative z-10">
          <span className="fade-in inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-950/40 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md">
            <span className="soft-pulse h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
            Applied technology learning
          </span>

          <h1 className="stagger-words mt-6 max-w-4xl text-4xl font-black leading-[1.04] tracking-[-0.045em] text-slate-50 sm:text-6xl lg:text-7xl">
            <span className="fade-up block">
              Build the technical skills
            </span>

            <span className="fade-up mt-2 block bg-linear-to-r from-cyan-300 via-sky-400 to-blue-500 bg-size-[200%_100%] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
              modern teams need.
            </span>
          </h1>

          <div className="scale-in delay-2 mt-6 h-px max-w-md origin-left bg-linear-to-r from-cyan-300 via-blue-400 to-transparent" />

          <p className="fade-up delay-3 mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Advance with structured courses, guided projects, and feedback from
            practitioners who understand real software delivery.
          </p>

          <div className="stagger mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="button-glow card-hover group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-xl border border-cyan-200/70 bg-linear-to-r from-cyan-200 via-cyan-400 to-sky-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-[0_16px_40px_-18px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-18px_rgba(255,255,255,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              <span className="absolute inset-y-0 -left-16 w-10 rotate-12 bg-linear-to-r from-transparent via-white/60 to-transparent transition-all duration-700 group-hover:left-[110%]" />

              <span className="relative">Explore Programs</span>

              <span className="relative transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/enroll"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-extrabold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-950/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              Enroll Now
            </Link>
          </div>

          <div className="stagger delay-3 mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
            {statistics.map(([value, label]) => (
              <div
                key={label}
                className="card-hover group relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-300/40 hover:bg-cyan-950/30 hover:shadow-[0_20px_50px_-30px_rgba(255,255,255,0.8)]"
              >
                <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-cyan-400/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

                <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-cyan-200/6 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <p className="relative text-2xl font-black tracking-tight text-cyan-300">
                  {value}
                </p>

                <p className="relative mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <p className="fade-in delay-5 mt-5 flex max-w-xl items-start gap-2 text-sm leading-6 text-slate-400">
            <CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />

            <span>
              Clear learning paths, practical outcomes, and flexible schedules.
            </span>
          </p>
        </div>

        <div className="slide-left delay-2 group relative z-10">
          <div className="absolute -inset-6 rounded-4xl bg-cyan-400/5 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/70 p-3 shadow-[0_35px_100px_-40px_rgba(3,3,3,1),0_0_60px_-35px_rgba(255,255,255,0.7)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:border-cyan-300/40 group-hover:shadow-[0_40px_110px_-40px_rgba(3,3,3,1),0_0_80px_-35px_rgba(255,255,255,0.85)]">
            <div className="absolute inset-0 bg-linear-to-br from-cyan-400/[0.07] via-transparent to-blue-500/[0.07]" />

            <div className="relative overflow-hidden rounded-xl border border-slate-700/60 bg-slate-950 p-3">
              <div className="mb-3 flex items-center justify-between gap-4">
                <div className="flex gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="soft-pulse h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </div>

                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <span className="soft-pulse h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
                  Learning workspace
                </p>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/hero.png"
                  alt="Technology training dashboard preview"
                  width={760}
                  height={560}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  priority
                  className="image-zoom aspect-19/14 w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:saturate-125"
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-cyan-300/4" />

                <div className="absolute inset-y-0 -left-24 w-16 rotate-12 bg-linear-to-r from-transparent via-white/10 to-transparent opacity-0 blur-sm transition-all duration-1000 group-hover:left-[110%] group-hover:opacity-100" />

                <div className="image-scan absolute inset-x-0 top-2 h-px bg-linear-to-r from-transparent via-cyan-200/80 to-transparent shadow-[0_0_16px_rgba(255,255,255,0.8)]" />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-px w-1/3 bg-linear-to-r from-cyan-400 via-blue-400 to-transparent transition-all duration-700 group-hover:w-full" />
          </div>

          <div className="float absolute -left-6 top-4 hidden rounded-2xl border border-slate-700/70 bg-slate-950/90 p-4 shadow-[0_20px_50px_-25px_rgba(3,3,3,1)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/40 sm:block lg:-left-10">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-100">
              <TrendingUp className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              Course Progress
            </p>

            <div className="mt-3 h-2 w-40 overflow-hidden rounded-full bg-slate-800">
              <div className="progress-fill h-full w-[78%] rounded-full bg-linear-to-r from-cyan-400 to-blue-500 shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
            </div>

            <p className="mt-2 text-xs text-slate-400">
              78% pathway complete
            </p>
          </div>

          <div className="float delay-long absolute bottom-5 right-2 hidden rounded-2xl border border-slate-700/70 bg-slate-950/90 p-4 shadow-[0_20px_50px_-25px_rgba(3,3,3,1)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/40 sm:block lg:-right-5 lg:bottom-10">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-100">
              <Users className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              Active Students
            </p>

            <p className="mt-2 text-2xl font-black tracking-tight text-cyan-300">
              1,284
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
