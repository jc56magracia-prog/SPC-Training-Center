import AdminEnrollmentDashboard from "@/components/AdminEnrollmentDashBoard"
import { requireAdmin } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export default async function AdminEnrollmentsPage() {
  const viewer = await requireAdmin("/admin/enrollments")
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("enrollments")
    .select(`
      id, user_id, course_id, full_name, email, phone, experience,
      schedule, message, agreement, status, created_at, document_name,
      document_size, courses(title)
    `)
    .order("created_at", { ascending: false })

  if (error) console.error("Failed to retrieve enrollments:", error.message)

  const enrollments = (data ?? []).map((row) => {
    const courses = Array.isArray(row.courses) ? row.courses[0] : row.courses
    return {
      id: Number(row.id),
      userId: row.user_id,
      courseId: Number(row.course_id),
      fullName: row.full_name,
      email: row.email,
      phone: row.phone,
      experience: row.experience,
      schedule: row.schedule,
      message: row.message ?? undefined,
      agreement: row.agreement,
      status: row.status,
      createdAt: row.created_at,
      courseTitle: courses?.title,
      documentName: row.document_name ?? undefined,
      documentSize:
        row.document_size === null
          ? undefined
          : Number(row.document_size),
    }
  })

  return (
    <AdminEnrollmentDashboard
      initialEnrollments={enrollments}
      administratorName={viewer.fullName}
      loadError={error ? "Unable to retrieve enrollments." : ""}
    />
  )
}
