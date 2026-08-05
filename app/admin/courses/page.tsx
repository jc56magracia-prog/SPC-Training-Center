import type { Metadata } from "next"
import Link from "next/link"

import CourseArchiveButton from "@/components/CourseArchiveButton"
import { requireAdmin } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export const metadata: Metadata = { title: "Manage Courses" }

export default async function AdminCoursesPage() {
  await requireAdmin("/admin/courses")
  const supabase = await createServerSupabaseClient()
  let { data: courses, error } = await supabase
    .from("courses")
    .select("id, title, category, level, featured, archived_at, created_at")
    .order("created_at", { ascending: false })

  if (error?.message.includes("archived_at")) {
    const fallback = await supabase
      .from("courses")
      .select("id, title, category, level, featured, created_at")
      .order("created_at", { ascending: false })
    courses = fallback.data?.map((course) => ({ ...course, archived_at: null })) ?? null
    error = fallback.error
  }

  return (
    <main className="container-page min-h-[70vh] py-16">
      <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-badge">Administrator</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-50">Course management</h1>
          <p className="mt-3 text-slate-400">Add, edit, archive, or restore training programs.</p>
        </div>
        <Link href="/admin/courses/new" className="primary-button">Add course</Link>
      </header>

      {error ? (
        <p className="rounded-2xl border border-red-400/30 bg-red-400/10 p-6 text-red-200">Courses could not be loaded.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
          <table className="w-full min-w-180 text-left text-sm">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr><th className="p-4">Course</th><th className="p-4">Category</th><th className="p-4">Level</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr>
            </thead>
            <tbody>
              {(courses ?? []).map((course) => (
                <tr key={course.id} className="border-b border-slate-800/70 text-slate-200 last:border-0">
                  <td className="p-4 font-semibold text-slate-50">{course.title}</td>
                  <td className="p-4">{course.category}</td>
                  <td className="p-4">{course.level}</td>
                  <td className="p-4">{course.archived_at ? "Archived" : "Active"}</td>
                  <td className="p-4">
                    <div className="flex items-start gap-3">
                      <Link href={`/admin/courses/${course.id}/edit`} className="rounded-lg border border-slate-700 px-3 py-2 font-semibold hover:border-cyan-400">Edit</Link>
                      <CourseArchiveButton courseId={Number(course.id)} archived={Boolean(course.archived_at)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
