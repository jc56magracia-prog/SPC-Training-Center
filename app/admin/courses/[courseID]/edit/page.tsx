import type { Metadata } from "next"
import { notFound } from "next/navigation"

import CourseFileUpload from "@/components/CourseFileUpload"
import EditCourseForm from "@/components/EditCourseForm"
import { convertCourse, type CourseDatabaseRow } from "@/data/courses"
import { requireAdmin } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export const metadata: Metadata = { title: "Edit Course" }

export default async function AdminEditCoursePage({
  params,
}: {
  params: Promise<{ courseID: string }>
}) {
  const { courseID } = await params
  await requireAdmin(`/admin/courses/${courseID}/edit`)
  const numericId = Number(courseID)
  if (!Number.isInteger(numericId) || numericId <= 0) notFound()

  const supabase = await createServerSupabaseClient()
  const [{ data: courseRow }, { data: material }] = await Promise.all([
    supabase.from("courses").select("*").eq("id", numericId).maybeSingle(),
    supabase
      .from("course_materials")
      .select("file_name, file_path, file_type, file_size")
      .eq("course_id", numericId)
      .maybeSingle(),
  ])

  if (!courseRow) notFound()
  const course = convertCourse({ ...courseRow, ...material } as CourseDatabaseRow)

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16">
      <section className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Admin Workspace</p>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-50 sm:text-4xl">Edit course details</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Update course information and its protected learning material.</p>
        </div>
        <EditCourseForm course={course} />
        <div className="mt-8">
          <CourseFileUpload courseId={course.id} currentFileName={course.fileName} />
        </div>
      </section>
    </main>
  )
}
