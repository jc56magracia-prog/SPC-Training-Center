import type { Metadata } from "next"
import Link from "next/link"

import type { EnrollmentStatus } from "@/data/types"
import { requireStudent } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "My Learning",
  description: "View your course enrollment requests and approved materials.",
}

const statusStyles: Record<EnrollmentStatus, string> = {
  pending: "border-amber-300/30 bg-amber-400/10 text-amber-200",
  approved: "border-cyan-300/30 bg-cyan-400/10 text-cyan-200",
  rejected: "border-red-300/30 bg-red-400/10 text-red-200",
  completed: "border-emerald-300/30 bg-emerald-400/10 text-emerald-200",
}

export default async function StudentDashboardPage() {
  const viewer = await requireStudent("/dashboard")
  const supabase = await createServerSupabaseClient()
  const { data: enrollments, error } = await supabase
    .from("enrollments")
    .select("id, course_id, status, created_at, courses(title, category, duration)")
    .eq("user_id", viewer.id)
    .order("created_at", { ascending: false })

  return (
    <main className="container-page min-h-[70vh] py-16 lg:py-24">
      <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-badge">Student dashboard</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-50 sm:text-4xl">
            Welcome, {viewer.fullName}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Track your enrollment requests and open materials after approval.
          </p>
        </div>
        <Link href="/enroll" className="primary-button">Request enrollment</Link>
      </header>

      {error ? (
        <p className="rounded-2xl border border-red-400/30 bg-red-400/10 p-6 text-red-200">
          Your enrollments could not be loaded.
        </p>
      ) : !enrollments?.length ? (
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
          <h2 className="text-xl font-semibold text-slate-50">No enrollment requests yet</h2>
          <p className="mt-2 text-slate-400">Choose a program and submit your first request.</p>
          <Link href="/courses" className="primary-button mt-6">Browse programs</Link>
        </section>
      ) : (
        <section className="grid gap-5 md:grid-cols-2">
          {enrollments.map((enrollment) => {
            const course = Array.isArray(enrollment.courses)
              ? enrollment.courses[0]
              : enrollment.courses
            const status = enrollment.status as EnrollmentStatus
            const canAccess = status === "approved" || status === "completed"

            return (
              <article key={enrollment.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      {course?.category ?? "Program"}
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-slate-50">
                      {course?.title ?? `Course #${enrollment.course_id}`}
                    </h2>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusStyles[status]}`}>
                    {status}
                  </span>
                </div>
                <p className="mt-4 text-sm text-slate-400">
                  Submitted {new Intl.DateTimeFormat("en-PH", { dateStyle: "medium" }).format(new Date(enrollment.created_at))}
                  {course?.duration ? ` · ${course.duration}` : ""}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/courses/${enrollment.course_id}`} className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200">
                    Course details
                  </Link>
                  {canAccess && (
                    <Link href={`/materials/${enrollment.course_id}`} className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950">
                      Open material
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </section>
      )}
    </main>
  )
}
