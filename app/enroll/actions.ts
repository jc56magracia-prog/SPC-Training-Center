"use server"

import { revalidatePath } from "next/cache"

import type { EnrollmentForm } from "@/data/types"
import { requireStudent } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

const experienceOptions = ["Beginner", "Intermediate", "Advanced"]
const scheduleOptions = [
  "Weekday evenings",
  "Weekend mornings",
  "Self-paced with check-ins",
]

const enrollmentFileBucket = "enrollment-files"
const maxDocumentSize = 6 * 1024 * 1024
const allowedDocumentTypes: Record<string, string[]> = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "application/msword": ["doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    "docx",
  ],
  "text/plain": ["txt"],
}

function validateDocument(file: File) {
  if (file.size <= 0) {
    return "Select a non-empty enrollment file."
  }

  if (file.size > maxDocumentSize) {
    return "The enrollment file must not exceed 6 MB."
  }

  const extension = file.name.split(".").pop()?.toLowerCase() ?? ""
  const allowedExtensions = allowedDocumentTypes[file.type]

  if (!allowedExtensions?.includes(extension)) {
    return "Use a PDF, JPG, PNG, DOC, DOCX, or TXT file."
  }

  return null
}

export async function createEnrollmentAction(
  form: EnrollmentForm,
  documentData: FormData
) {
  const viewer = await requireStudent("/enroll")
  const courseId = Number(form.selectedCourse)

  if (
    !Number.isInteger(courseId) ||
    courseId <= 0 ||
    !form.fullName.trim() ||
    !form.phone.trim() ||
    !experienceOptions.includes(form.experience) ||
    !scheduleOptions.includes(form.schedule) ||
    !form.agreement
  ) {
    return { success: false, error: "Please complete all required fields." }
  }

  const supabase = await createServerSupabaseClient()
  let { data: course, error: courseError } = await supabase
    .from("courses")
    .select("id")
    .eq("id", courseId)
    .is("archived_at", null)
    .maybeSingle()

  if (courseError?.message.includes("archived_at")) {
    const fallback = await supabase
      .from("courses")
      .select("id")
      .eq("id", courseId)
      .maybeSingle()
    course = fallback.data
    courseError = fallback.error
  }

  if (courseError || !course) {
    return { success: false, error: "This course is not available for enrollment." }
  }

  const documentValue = documentData.get("document")
  let document: File | null = null

  if (documentValue !== null) {
    if (!(documentValue instanceof File)) {
      return { success: false, error: "Select a valid enrollment file." }
    }

    const documentError = validateDocument(documentValue)

    if (documentError) {
      return { success: false, error: documentError }
    }

    document = documentValue
  }

  let documentPath: string | null = null

  if (document) {
    const safeName =
      document.name
        .replace(/[^a-zA-Z0-9._-]/g, "-")
        .replace(/-+/g, "-")
        .slice(-120) || "document"

    documentPath = `students/${viewer.id}/${courseId}/${crypto.randomUUID()}-${safeName}`
    const fileBytes = new Uint8Array(await document.arrayBuffer())
    const { error: uploadError } = await supabase.storage
      .from(enrollmentFileBucket)
      .upload(documentPath, fileBytes, {
        contentType: document.type,
        cacheControl: "3600",
        upsert: false,
      })

    if (uploadError) {
      console.error("Failed to upload enrollment file:", uploadError.message)
      return {
        success: false,
        error: "Unable to upload the enrollment file. Check the file and try again.",
      }
    }
  }

  const { error } = await supabase.from("enrollments").insert({
    user_id: viewer.id,
    course_id: courseId,
    full_name: form.fullName.trim(),
    email: viewer.email.toLowerCase(),
    phone: form.phone.trim(),
    experience: form.experience,
    schedule: form.schedule,
    message: form.message.trim() || null,
    agreement: true,
    status: "pending",
    document_name: document?.name.slice(0, 255) ?? null,
    document_path: documentPath,
    document_type: document?.type ?? null,
    document_size: document?.size ?? null,
  })

  if (error && documentPath) {
    const { error: cleanupError } = await supabase.storage
      .from(enrollmentFileBucket)
      .remove([documentPath])

    if (cleanupError) {
      console.error(
        "Failed to clean up enrollment file after database error:",
        cleanupError.message
      )
    }
  }

  if (error?.code === "23505") {
    return {
      success: false,
      error: "You have already requested enrollment in this course.",
    }
  }

  if (error) {
    console.error("Failed to create enrollment:", error.message)
    return { success: false, error: "Unable to submit your enrollment request." }
  }

  revalidatePath("/dashboard")
  revalidatePath("/admin")
  revalidatePath("/admin/enrollments")
  return { success: true }
}
