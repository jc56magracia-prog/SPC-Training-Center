"use server"

import { revalidatePath, revalidateTag } from "next/cache"

import type { CourseForm, EnrollmentStatus } from "@/data/types"
import { requireAdmin } from "@/lib/auth"
import { COURSES_CACHE_TAG } from "@/lib/cache-tags"
import { createServerSupabaseClient } from "@/lib/supabase/server"

const statuses: EnrollmentStatus[] = [
  "pending",
  "approved",
  "rejected",
  "completed",
]

const allowedFileTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
]

const maxFileSize = 6 * 1024 * 1024

const imageBucket = "course-images"
const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"]
const maxImageSize = 5 * 1024 * 1024

function getCourseValues(form: CourseForm) {
  const required = [
    form.title,
    form.description,
    form.category,
    form.instructor,
    form.duration,
    form.level,
    form.image,
  ]

  if (required.some((value) => !value.trim())) {
    return null
  }

  return {
    title: form.title.trim(),
    category: form.category.trim(),
    short_description: form.description.trim().slice(0, 160),
    description: form.description.trim(),
    instructor: form.instructor.trim(),
    duration: form.duration.trim(),
    level: form.level.trim(),
    image: form.image.trim(),
    objectives: form.objectives
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
    modules: form.modules
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
  }
}

function validId(value: number) {
  return Number.isInteger(value) && value > 0
}

function getStorageErrorMessage(
  message: string,
  bucketName: string,
  itemName: string
) {
  const normalizedMessage = message.toLowerCase()

  if (normalizedMessage.includes("bucket not found")) {
    return `The Supabase Storage bucket "${bucketName}" does not exist.`
  }

  if (
    normalizedMessage.includes("row-level security") ||
    normalizedMessage.includes("unauthorized") ||
    normalizedMessage.includes("permission")
  ) {
    return `Storage permission denied for "${bucketName}". Check its Supabase Storage policies.`
  }

  if (
    normalizedMessage.includes("payload too large") ||
    normalizedMessage.includes("maximum allowed size")
  ) {
    return `The ${itemName} exceeds the allowed upload size.`
  }

  return `${itemName} upload failed: ${message}`
}

export async function createCourseAction(
  form: CourseForm,
  imageData: FormData
) {
  await requireAdmin("/admin/courses/new")

  const image = imageData.get("image")

  if (!(image instanceof File)) {
    return { success: false, error: "Select a course image." }
  }

  const imageError = validateImage(image)

  if (imageError) {
    return { success: false, error: imageError }
  }

  const supabase = await createServerSupabaseClient()
  const uploadedImage = await uploadCourseImage(supabase, image)

  if (!uploadedImage.success) {
    return uploadedImage
  }

  const values = getCourseValues({
    ...form,
    image: uploadedImage.publicUrl,
  })

  if (!values) {
    await supabase.storage
      .from(imageBucket)
      .remove([uploadedImage.filePath])

    return {
      success: false,
      error: "Please complete all required fields.",
    }
  }

  const { data, error } = await supabase
    .from("courses")
    .insert({
      ...values,
      instructor_role: "",
      instructor_bio: "",
      students: 0,
      rating: 0,
      requirements: [],
      featured: false,
      image_path: uploadedImage.filePath,
    })
    .select("id")
    .single()

  if (error) {
    await supabase.storage
      .from(imageBucket)
      .remove([uploadedImage.filePath])

    console.error("Failed to create course:", error)

    return {
      success: false,
      error: `Unable to create the course: ${error.message}`,
    }
  }

  revalidatePath("/courses")
  revalidatePath("/admin")
  revalidatePath("/admin/courses")
  revalidateTag(COURSES_CACHE_TAG)

  return {
    success: true,
    id: Number(data.id),
  }
}

export async function updateCourseAction(
  courseId: number,
  form: CourseForm,
  imageData: FormData
) {
  await requireAdmin(`/admin/courses/${courseId}/edit`)

  if (!validId(courseId)) {
    return { success: false, error: "Invalid course." }
  }

  const supabase = await createServerSupabaseClient()

  const {
    data: currentCourse,
    error: currentCourseError,
  } = await supabase
    .from("courses")
    .select("image, image_path")
    .eq("id", courseId)
    .maybeSingle()

  if (currentCourseError) {
    console.error("Failed to retrieve course:", currentCourseError)

    return {
      success: false,
      error: `Unable to retrieve the course: ${currentCourseError.message}`,
    }
  }

  if (!currentCourse) {
    return {
      success: false,
      error: "The course could not be found.",
    }
  }

  const image = imageData.get("image")
  let uploadedImage: Awaited<ReturnType<typeof uploadCourseImage>> | null =
    null

  if (image instanceof File && image.size > 0) {
    const imageError = validateImage(image)

    if (imageError) {
      return { success: false, error: imageError }
    }

    uploadedImage = await uploadCourseImage(supabase, image)

    if (!uploadedImage.success) {
      return uploadedImage
    }
  }

  const currentImage =
    typeof currentCourse.image === "string"
      ? currentCourse.image.trim()
      : ""

  const nextImage = uploadedImage?.success
    ? uploadedImage.publicUrl
    : currentImage

  const values = getCourseValues({
    ...form,
    image: nextImage,
  })

  if (!values) {
    if (uploadedImage?.success) {
      await supabase.storage
        .from(imageBucket)
        .remove([uploadedImage.filePath])
    }

    return {
      success: false,
      error: "Please complete all required fields.",
    }
  }

  const { error } = await supabase
    .from("courses")
    .update({
      ...values,
      ...(uploadedImage?.success
        ? { image_path: uploadedImage.filePath }
        : {}),
    })
    .eq("id", courseId)

  if (error) {
    if (uploadedImage?.success) {
      await supabase.storage
        .from(imageBucket)
        .remove([uploadedImage.filePath])
    }

    console.error("Failed to update course:", error)

    return {
      success: false,
      error: `Unable to update the course: ${error.message}`,
    }
  }

  if (
    uploadedImage?.success &&
    currentCourse.image_path &&
    currentCourse.image_path !== uploadedImage.filePath
  ) {
    const { error: removeError } = await supabase.storage
      .from(imageBucket)
      .remove([currentCourse.image_path])

    if (removeError) {
      console.error(
        "Failed to remove previous course image:",
        removeError
      )
    }
  }

  revalidatePath(`/courses/${courseId}`)
  revalidatePath(`/admin/courses/${courseId}/edit`)
  revalidatePath("/courses")
  revalidatePath("/admin")
  revalidatePath("/admin/courses")
  revalidateTag(COURSES_CACHE_TAG)

  return { success: true }
}

function validateImage(image: File) {
  if (!allowedImageTypes.includes(image.type)) {
    return "Use a JPEG, PNG, or WebP image."
  }

  if (image.size <= 0) {
    return "Select a non-empty course image."
  }

  if (image.size > maxImageSize) {
    return "The course image must not exceed 5 MB."
  }

  return null
}

async function uploadCourseImage(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>,
  image: File
) {
  try {
    const extension =
      image.type === "image/png"
        ? "png"
        : image.type === "image/webp"
          ? "webp"
          : "jpg"

    const filePath = `courses/${crypto.randomUUID()}.${extension}`
    const imageBytes = new Uint8Array(await image.arrayBuffer())

    const {
      data: uploadData,
      error: uploadError,
    } = await supabase.storage
      .from(imageBucket)
      .upload(filePath, imageBytes, {
        contentType: image.type,
        cacheControl: "31536000",
        upsert: false,
      })

    if (uploadError) {
      console.error("Failed to upload course image:", uploadError)

      return {
        success: false as const,
        error: getStorageErrorMessage(
          uploadError.message,
          imageBucket,
          "Course image"
        ),
      }
    }

    const storedPath = uploadData.path || filePath

    const { data: publicUrlData } = supabase.storage
      .from(imageBucket)
      .getPublicUrl(storedPath)

    const publicUrl = publicUrlData.publicUrl?.trim()

    if (!publicUrl) {
      await supabase.storage.from(imageBucket).remove([storedPath])

      return {
        success: false as const,
        error: "Unable to generate the course image URL.",
      }
    }

    return {
      success: true as const,
      filePath: storedPath,
      publicUrl,
    }
  } catch (error) {
    console.error("Unexpected course image upload error:", error)

    return {
      success: false as const,
      error:
        error instanceof Error
          ? `Course image upload failed: ${error.message}`
          : "An unexpected course image upload error occurred.",
    }
  }
}

export async function setCourseArchivedAction(
  courseId: number,
  archived: boolean
) {
  await requireAdmin("/admin/courses")

  if (!validId(courseId)) {
    return { success: false, error: "Invalid course." }
  }

  const supabase = await createServerSupabaseClient()

  const { error } = await supabase
    .from("courses")
    .update({
      archived_at: archived ? new Date().toISOString() : null,
    })
    .eq("id", courseId)

  if (error) {
    console.error("Failed to archive course:", error)

    return {
      success: false,
      error: `Unable to update the course: ${error.message}`,
    }
  }

  revalidatePath("/courses")
  revalidatePath("/admin")
  revalidatePath("/admin/courses")
  revalidateTag(COURSES_CACHE_TAG)

  return { success: true }
}

export async function updateEnrollmentStatusAction(
  enrollmentId: number,
  status: EnrollmentStatus
) {
  await requireAdmin("/admin/enrollments")

  if (!validId(enrollmentId) || !statuses.includes(status)) {
    return {
      success: false,
      error: "Invalid enrollment update.",
    }
  }

  const supabase = await createServerSupabaseClient()

  const { error } = await supabase
    .from("enrollments")
    .update({ status })
    .eq("id", enrollmentId)

  if (error) {
    console.error("Failed to update enrollment:", error)

    return {
      success: false,
      error: `Unable to update the enrollment: ${error.message}`,
    }
  }

  revalidatePath("/dashboard")
  revalidatePath("/admin")
  revalidatePath("/admin/enrollments")

  return { success: true }
}

export async function deleteEnrollmentAction(enrollmentId: number) {
  await requireAdmin("/admin/enrollments")

  if (!validId(enrollmentId)) {
    return { success: false, error: "Invalid enrollment." }
  }

  const supabase = await createServerSupabaseClient()

  const {
    data: enrollment,
    error: enrollmentError,
  } = await supabase
    .from("enrollments")
    .select("document_path")
    .eq("id", enrollmentId)
    .maybeSingle()

  if (enrollmentError) {
    console.error(
      "Failed to retrieve enrollment before deletion:",
      enrollmentError
    )

    return {
      success: false,
      error: `Unable to retrieve the enrollment: ${enrollmentError.message}`,
    }
  }

  if (enrollment?.document_path) {
    const { error: removeError } = await supabase.storage
      .from("enrollment-files")
      .remove([enrollment.document_path])

    if (removeError) {
      console.error(
        "Failed to remove enrollment file:",
        removeError
      )

      return {
        success: false,
        error: "Unable to remove the enrollment file. The enrollment was not deleted.",
      }
    }
  }

  const { error } = await supabase
    .from("enrollments")
    .delete()
    .eq("id", enrollmentId)

  if (error) {
    console.error("Failed to delete enrollment:", error)

    return {
      success: false,
      error: `Unable to delete the enrollment: ${error.message}`,
    }
  }

  revalidatePath("/admin")
  revalidatePath("/admin/enrollments")

  return { success: true }
}

export async function uploadCourseFileAction(formData: FormData) {
  await requireAdmin("/admin/courses")

  const courseId = Number(formData.get("courseId"))
  const file = formData.get("file")

  if (!validId(courseId) || !(file instanceof File)) {
    return {
      success: false,
      error: "Select a valid course file.",
    }
  }

  if (file.size <= 0) {
    return {
      success: false,
      error: "Select a non-empty course file.",
    }
  }

  if (!allowedFileTypes.includes(file.type)) {
    return {
      success: false,
      error: "Use a PDF, Word, PowerPoint, or text file.",
    }
  }

  if (file.size > maxFileSize) {
    return {
      success: false,
      error: "The course file must not exceed 6 MB.",
    }
  }

  const supabase = await createServerSupabaseClient()

  const {
    data: currentMaterial,
    error: currentMaterialError,
  } = await supabase
    .from("course_materials")
    .select("file_path")
    .eq("course_id", courseId)
    .maybeSingle()

  if (currentMaterialError) {
    console.error(
      "Failed to retrieve current course material:",
      currentMaterialError
    )

    return {
      success: false,
      error: `Unable to retrieve the current course file: ${currentMaterialError.message}`,
    }
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-")
  const filePath = `courses/${courseId}/${Date.now()}-${safeName}`
  const fileBytes = new Uint8Array(await file.arrayBuffer())

  const { error: uploadError } = await supabase.storage
    .from("course-files")
    .upload(filePath, fileBytes, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    })

  if (uploadError) {
    console.error("Failed to upload course file:", uploadError)

    return {
      success: false,
      error: getStorageErrorMessage(
        uploadError.message,
        "course-files",
        "Course file"
      ),
    }
  }

  const { error: metadataError } = await supabase
    .from("course_materials")
    .upsert(
      {
        course_id: courseId,
        file_name: file.name,
        file_path: filePath,
        file_type: file.type,
        file_size: file.size,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "course_id" }
    )

  if (metadataError) {
    await supabase.storage
      .from("course-files")
      .remove([filePath])

    console.error(
      "Failed to save course file metadata:",
      metadataError
    )

    return {
      success: false,
      error: `Unable to save the course file: ${metadataError.message}`,
    }
  }

  if (
    currentMaterial?.file_path &&
    currentMaterial.file_path !== filePath
  ) {
    const { error: removeError } = await supabase.storage
      .from("course-files")
      .remove([currentMaterial.file_path])

    if (removeError) {
      console.error(
        "Failed to remove previous course file:",
        removeError
      )
    }
  }

  revalidatePath(`/admin/courses/${courseId}/edit`)

  return { success: true }
}
