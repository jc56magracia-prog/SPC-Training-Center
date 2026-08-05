"use server"

import { revalidatePath, revalidateTag } from "next/cache"

import type { InstructorForm } from "@/data/types"
import { requireAdmin } from "@/lib/auth"
import { INSTRUCTORS_CACHE_TAG } from "@/lib/cache-tags"
import { createServerSupabaseClient } from "@/lib/supabase/server"

const STORAGE_BUCKET = "course-images"

type ActionResult =
  | {
      success: true
      id?: number
    }
  | {
      success: false
      error: string
    }

function validateInstructorForm(form: InstructorForm): string | null {
  if (!form.name.trim()) {
    return "Instructor name is required."
  }

  if (!form.role.trim()) {
    return "Professional role is required."
  }

  if (!form.specializations.trim()) {
    return "At least one specialization is required."
  }

  if (!form.experience.trim()) {
    return "Experience is required."
  }

  if (!form.biography.trim()) {
    return "Biography is required."
  }

  return null
}

function getFileExtension(fileName: string) {
  const extension = fileName.split(".").pop()

  return extension?.toLowerCase() || "jpg"
}

function validateImage(file: File): string | null {
  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ]

  if (!allowedTypes.includes(file.type)) {
    return "Only JPG, PNG, and WebP images are allowed."
  }

  const maximumFileSize = 5 * 1024 * 1024

  if (file.size > maximumFileSize) {
    return "The instructor image must not exceed 5 MB."
  }

  return null
}

type ServerSupabaseClient = Awaited<
  ReturnType<typeof createServerSupabaseClient>
>

async function uploadInstructorImage(
  supabase: ServerSupabaseClient,
  file: File,
) {
  const validationError = validateImage(file)

  if (validationError) {
    throw new Error(validationError)
  }

  const extension = getFileExtension(file.name)
  const filePath = `instructors/${crypto.randomUUID()}.${extension}`

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    })

  if (uploadError) {
    throw new Error(uploadError.message)
  }

  const { data } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(filePath)

  return {
    imageUrl: data.publicUrl,
    imagePath: filePath,
  }
}

async function deleteInstructorImage(
  supabase: ServerSupabaseClient,
  imagePath: string | null,
) {
  if (!imagePath) {
    return
  }

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([imagePath])

  if (error) {
    console.error("Unable to delete instructor image:", error.message)
  }
}

export async function createInstructorAction(
  form: InstructorForm,
  imageData: FormData
): Promise<ActionResult> {
  try {
    await requireAdmin("/admin/instructors/new")

    const validationError = validateInstructorForm(form)

    if (validationError) {
      return {
        success: false,
        error: validationError,
      }
    }

    const image = imageData.get("image")

    if (!(image instanceof File) || image.size === 0) {
      return {
        success: false,
        error: "Instructor photo is required.",
      }
    }

    const supabase = await createServerSupabaseClient()
    const uploadedImage = await uploadInstructorImage(supabase, image)

    const { data, error } = await supabase
      .from("instructors")
      .insert({
        name: form.name.trim(),
        role: form.role.trim(),
        specializations: form.specializations.trim(),
        experience: form.experience.trim(),
        biography: form.biography.trim(),
        is_active: form.active,
        image: uploadedImage.imageUrl,
        image_path: uploadedImage.imagePath,
      })
      .select("id")
      .single()

    if (error) {
      await deleteInstructorImage(supabase, uploadedImage.imagePath)

      return {
        success: false,
        error: error.message,
      }
    }

    revalidatePath("/admin/instructors")
    revalidatePath("/instructors")
    revalidateTag(INSTRUCTORS_CACHE_TAG)

    return {
      success: true,
      id: data.id,
    }
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to create the instructor.",
    }
  }
}

export async function updateInstructorAction(
  instructorId: number,
  form: InstructorForm,
  imageData: FormData
): Promise<ActionResult> {
  try {
    await requireAdmin(`/admin/instructors/${instructorId}/edit`)

    const validationError = validateInstructorForm(form)

    if (validationError) {
      return {
        success: false,
        error: validationError,
      }
    }

    if (!instructorId) {
      return {
        success: false,
        error: "Invalid instructor ID.",
      }
    }

    const supabase = await createServerSupabaseClient()
    const { data: currentInstructor, error: fetchError } = await supabase
      .from("instructors")
      .select("id, image, image_path")
      .eq("id", instructorId)
      .single()

    if (fetchError || !currentInstructor) {
      return {
        success: false,
        error: fetchError?.message ?? "Instructor not found.",
      }
    }

    const image = imageData.get("image")
    let uploadedImage:
      | {
          imageUrl: string
          imagePath: string
        }
      | undefined

    if (image instanceof File && image.size > 0) {
      uploadedImage = await uploadInstructorImage(supabase, image)
    }

    const updateValues: {
      name: string
      role: string
      specializations: string
      experience: string
      biography: string
      is_active: boolean
      updated_at: string
      image?: string
      image_path?: string
    } = {
      name: form.name.trim(),
      role: form.role.trim(),
      specializations: form.specializations.trim(),
      experience: form.experience.trim(),
      biography: form.biography.trim(),
      is_active: form.active,
      updated_at: new Date().toISOString(),
    }

    if (uploadedImage) {
      updateValues.image = uploadedImage.imageUrl
      updateValues.image_path = uploadedImage.imagePath
    }

    const { error: updateError } = await supabase
      .from("instructors")
      .update(updateValues)
      .eq("id", instructorId)

    if (updateError) {
      if (uploadedImage) {
        await deleteInstructorImage(supabase, uploadedImage.imagePath)
      }

      return {
        success: false,
        error: updateError.message,
      }
    }

    if (uploadedImage && currentInstructor.image_path) {
      await deleteInstructorImage(supabase, currentInstructor.image_path)
    }

    revalidatePath("/admin/instructors")
    revalidatePath(`/admin/instructors/${instructorId}/edit`)
    revalidatePath("/instructors")
    revalidateTag(INSTRUCTORS_CACHE_TAG)

    return {
      success: true,
      id: instructorId,
    }
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to update the instructor.",
    }
  }
}
