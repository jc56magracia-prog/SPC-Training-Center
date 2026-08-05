import Image from "next/image"
import Link from "next/link"

import { requireAdmin } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

type InstructorRow = {
  id: number
  name: string
  role: string
  specializations: string[] | null
  experience: string
  biography: string
  image: string | null
  image_path: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export default async function InstructorsPage() {
  await requireAdmin("/admin/instructors")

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
      image_path,
      is_active,
      created_at,
      updated_at
    `)
    .order("created_at", { ascending: false })

  const instructors = (data ?? []) as InstructorRow[]

  if (error) {
    console.error("Failed to load instructors:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    })
  }

  return (
    <main className="min-h-screen bg-canvas px-6 py-8 text-slate-50">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-100">
              Administrator
            </span>

            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
              Instructor management
            </h1>

            <p className="mt-2 text-slate-400">
              Add instructors and keep their public profiles current.
            </p>
          </div>

          <Link
            href="/admin/instructors/new"
            className="inline-flex items-center justify-center rounded-2xl border border-emerald-700 bg-emerald-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            Add instructor
          </Link>
        </div>

        {error ? (
          <div className="mt-12 rounded-2xl border border-red-400/40 bg-red-400/10 px-6 py-8 text-red-200">
            <p className="font-medium">
              Instructors could not be loaded.
            </p>

            <p className="mt-2 text-sm">
              {error.message}
            </p>
          </div>
        ) : instructors.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/70 px-6 py-10 text-center">
            <h2 className="text-xl font-semibold">
              No instructors found
            </h2>

            <p className="mt-2 text-slate-400">
              Add your first instructor.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {instructors.map((instructor) => (
              <article
                key={instructor.id}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
              >
                <div className="relative aspect-4/3 bg-slate-800">
                  {instructor.image ? (
                    <Image
                      src={instructor.image}
                      alt={instructor.name}
                      fill
                      sizes="(min-width: 1280px) 28vw, (min-width: 768px) 44vw, 90vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-500">
                      No image
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold">
                        {instructor.name}
                      </h2>

                      <p className="mt-1 text-sm text-emerald-300">
                        {instructor.role}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        instructor.is_active
                          ? "bg-emerald-400/10 text-emerald-300"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {instructor.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                    {instructor.experience}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(instructor.specializations ?? []).map(
                      (specialization) => (
                        <span
                          key={specialization}
                          className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
                        >
                          {specialization}
                        </span>
                      )
                    )}
                  </div>

                  <Link
                    href={`/admin/instructors/${instructor.id}/edit`}
                    className="mt-6 inline-flex rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold transition hover:border-emerald-400 hover:text-emerald-300"
                  >
                    Edit instructor
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
