import "server-only"

import { getViewer } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

type MaterialAccessError = {
  ok: false
  status: 400 | 401 | 403 | 404 | 500
  message: string
}

type MaterialAccessSuccess = {
  ok: true
  material: {
    courseId: number
    courseTitle: string
    fileName: string
    filePath: string
    fileType: string
    fileSize: number
  }
}

export type MaterialAccess = MaterialAccessError | MaterialAccessSuccess

export async function getMaterialAccess(courseId: number): Promise<MaterialAccess> {
  if (!Number.isInteger(courseId) || courseId <= 0) {
    return { ok: false, status: 400, message: "Invalid course." }
  }

  const viewer = await getViewer()

  if (!viewer) {
    return { ok: false, status: 401, message: "Log in to view this material." }
  }

  const supabase = await createServerSupabaseClient()

  if (viewer.role === "student") {
    const { data: enrollment, error } = await supabase
      .from("enrollments")
      .select("id")
      .eq("user_id", viewer.id)
      .eq("course_id", courseId)
      .in("status", ["approved", "completed"])
      .maybeSingle()

    if (error) {
      console.error("Failed to verify material access:", error.message)
      return { ok: false, status: 500, message: "Material access could not be verified." }
    }

    if (!enrollment) {
      return {
        ok: false,
        status: 403,
        message: "Administrator approval is required before viewing this material.",
      }
    }
  }

  const [{ data: material, error: materialError }, { data: course }] =
    await Promise.all([
      supabase
        .from("course_materials")
        .select("file_name, file_path, file_type, file_size")
        .eq("course_id", courseId)
        .maybeSingle(),
      supabase.from("courses").select("title").eq("id", courseId).maybeSingle(),
    ])

  if (materialError) {
    console.error("Failed to retrieve course material:", materialError.message)
    return { ok: false, status: 500, message: "The course material could not be loaded." }
  }

  if (!material) {
    return { ok: false, status: 404, message: "No material is available for this course." }
  }

  return {
    ok: true,
    material: {
      courseId,
      courseTitle: course?.title ?? `Course #${courseId}`,
      fileName: material.file_name,
      filePath: material.file_path,
      fileType: material.file_type,
      fileSize: Number(material.file_size),
    },
  }
}
