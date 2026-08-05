import { supabase } from "../lib/supabase"

import type {
  Enrollment,
  EnrollmentForm,
  EnrollmentStatus,
} from "./types"

type EnrollmentDatabaseRow = {
  id: number
  user_id: string
  course_id: number
  full_name: string
  email: string
  phone: string
  experience: string
  schedule: string
  message: string | null
  agreement: boolean
  status: EnrollmentStatus
  created_at: string

  courses:
    | {
        title: string
      }
    | {
        title: string
      }[]
    | null
}

function getCourseTitle(
  courses: EnrollmentDatabaseRow["courses"]
): string | undefined {
  if (!courses) {
    return undefined
  }

  if (Array.isArray(courses)) {
    return courses[0]?.title
  }

  return courses.title
}

function convertEnrollment(
  row: EnrollmentDatabaseRow
): Enrollment {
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
    courseTitle: getCourseTitle(row.courses),
  }
}

export async function createEnrollment(
  form: EnrollmentForm
): Promise<{
  success: boolean
  error?: string
}> {
  if (form.selectedCourse === "") {
    return {
      success: false,
      error: "Please select a course.",
    }
  }

  if (!form.agreement) {
    return {
      success: false,
      error: "You must agree before submitting.",
    }
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError) {
    console.error(
      "Failed to retrieve authenticated user:",
      userError.message
    )

    return {
      success: false,
      error: userError.message,
    }
  }

  if (!user) {
    return {
      success: false,
      error:
        "You must log in before requesting enrollment.",
    }
  }

  const { error } = await supabase
    .from("enrollments")
    .insert({
      user_id: user.id,
      course_id: form.selectedCourse,
      full_name: form.fullName.trim(),

      // Use the authenticated account email when available.
      email: (
        user.email ?? form.email
      )
        .trim()
        .toLowerCase(),

      phone: form.phone.trim(),
      experience: form.experience,
      schedule: form.schedule,
      message: form.message.trim() || null,
      agreement: form.agreement,
      status: "pending",
    })

  if (error) {
    console.error(
      "Failed to create enrollment:",
      error.message
    )

    if (error.code === "23505") {
      return {
        success: false,
        error:
          "You have already requested enrollment in this course.",
      }
    }

    return {
      success: false,
      error: error.message,
    }
  }

  return {
    success: true,
  }
}

export async function getEnrollments(): Promise<
  Enrollment[]
> {
  const { data, error } = await supabase
    .from("enrollments")
    .select(`
      id,
      user_id,
      course_id,
      full_name,
      email,
      phone,
      experience,
      schedule,
      message,
      agreement,
      status,
      created_at,
      courses (
        title
      )
    `)
    .order("created_at", {
      ascending: false,
    })

  if (error) {
    console.error(
      "Failed to retrieve enrollments:",
      error.message
    )

    return []
  }

  return (
    data as unknown as EnrollmentDatabaseRow[]
  ).map(convertEnrollment)
}

export async function getEnrollmentById(
  enrollmentId: string | number
): Promise<Enrollment | null> {
  const numericId = Number(enrollmentId)

  if (
    !Number.isInteger(numericId) ||
    numericId <= 0
  ) {
    return null
  }

  const { data, error } = await supabase
    .from("enrollments")
    .select(`
      id,
      user_id,
      course_id,
      full_name,
      email,
      phone,
      experience,
      schedule,
      message,
      agreement,
      status,
      created_at,
      courses (
        title
      )
    `)
    .eq("id", numericId)
    .single()

  if (error || !data) {
    console.error(
      "Failed to retrieve enrollment:",
      error?.message ?? "Enrollment not found"
    )

    return null
  }

  return convertEnrollment(
    data as unknown as EnrollmentDatabaseRow
  )
}

export async function updateEnrollmentStatus(
  enrollmentId: number,
  status: EnrollmentStatus
): Promise<{
  success: boolean
  error?: string
}> {
  const numericId = Number(enrollmentId)

  if (
    !Number.isInteger(numericId) ||
    numericId <= 0
  ) {
    return {
      success: false,
      error: "Invalid enrollment ID.",
    }
  }

  const validStatuses: EnrollmentStatus[] = [
    "pending",
    "approved",
    "rejected",
    "completed",
  ]

  if (!validStatuses.includes(status)) {
    return {
      success: false,
      error: "Invalid enrollment status.",
    }
  }

  const { error } = await supabase
    .from("enrollments")
    .update({
      status,
    })
    .eq("id", numericId)

  if (error) {
    console.error(
      "Failed to update enrollment:",
      error.message
    )

    return {
      success: false,
      error: error.message,
    }
  }

  return {
    success: true,
  }
}

export async function deleteEnrollment(
  enrollmentId: number
): Promise<{
  success: boolean
  error?: string
}> {
  const numericId = Number(enrollmentId)

  if (
    !Number.isInteger(numericId) ||
    numericId <= 0
  ) {
    return {
      success: false,
      error: "Invalid enrollment ID.",
    }
  }

  const { error } = await supabase
    .from("enrollments")
    .delete()
    .eq("id", numericId)

  if (error) {
    console.error(
      "Failed to delete enrollment:",
      error.message
    )

    return {
      success: false,
      error: error.message,
    }
  }

  return {
    success: true,
  }
}