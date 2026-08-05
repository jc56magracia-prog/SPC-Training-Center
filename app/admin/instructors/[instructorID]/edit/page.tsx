import type { Metadata } from "next"
import { notFound } from "next/navigation"

import InstructorForm from "@/components/InstructorForm"
import { requireAdmin } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "Edit Instructor",
}

type InstructorRow = {
  id: number
  name: string
  role: string
  specializations: string[] | string | null
  experience: string
  biography: string
  image: string | null
  is_active: boolean
}

function formatSpecializations(
  specializations: InstructorRow["specializations"]
): string {
  if (Array.isArray(specializations)) {
    return specializations.join("\n")
  }

  if (typeof specializations === "string") {
    return specializations
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean)
      .join("\n")
  }

  return ""
}

export default async function EditInstructorPage({
  params,
}: {
  params: Promise<{ instructorID: string }>
}) {
  const { instructorID } = await params

  await requireAdmin(`/admin/instructors/${instructorID}/edit`)

  if (!instructorID.trim()) {
    notFound()
  }

  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase
    .from("instructors")
    .select(`
      id,
      name,
      role,
      specializations,
      experience,
      biography,
      image,
      is_active
    `)
    .eq("id", instructorID)
    .maybeSingle()

  if (error) {
    console.error("Failed to load instructor:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    })

    notFound()
  }

  if (!data) {
    notFound()
  }

  const instructor = data as InstructorRow

  return (
    <main className="container-page min-h-[70vh] py-16">
      <div className="mx-auto max-w-4xl">
        <span className="section-badge">
          Admin workspace
        </span>

        <h1 className="mt-4 text-3xl font-bold text-slate-50">
          Edit instructor
        </h1>

        <p className="mb-8 mt-3 text-slate-400">
          Update this instructor&apos;s public profile and photo.
        </p>

        <InstructorForm
          instructorId={instructor.id}
          currentImage={instructor.image ?? undefined}
          initialValues={{
            name: instructor.name,
            role: instructor.role,
            specializations: formatSpecializations(
              instructor.specializations
            ),
            experience: instructor.experience,
            biography: instructor.biography,
            active: instructor.is_active,
          }}
        />
      </div>
    </main>
  )
}
