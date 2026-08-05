import "server-only"

import { unstable_cache } from "next/cache"

import type { Instructor } from "@/data/types"
import { INSTRUCTORS_CACHE_TAG } from "@/lib/cache-tags"
import { createPublicSupabaseClient } from "@/lib/supabase/public"

export const fallbackInstructors: Instructor[] = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Senior Full-Stack Architect",
    specializations: ["Next.js", "React", "Cloud Architecture"],
    experience: "12 years",
    biography:
      "Alex has led application platform teams for high-growth SaaS companies and specializes in production-grade frontend architecture.",
    image: "/Instructor1.jpg",
    imagePath: null,
    active: true,
  },
  {
    id: 2,
    name: "Maya Chen",
    role: "Python Automation Lead",
    specializations: ["Python", "Automation", "Data Workflows"],
    experience: "10 years",
    biography:
      "Maya designs automation systems that streamline operations, reporting, and data processing for enterprise teams.",
    image: "/Instructor2.jpg",
    imagePath: null,
    active: true,
  },
  {
    id: 3,
    name: "Jordan Lee",
    role: "Frontend Engineering Manager",
    specializations: ["React", "Design Systems", "Accessibility"],
    experience: "9 years",
    biography:
      "Jordan helps developers create accessible interfaces and scalable component systems for professional software products.",
    image: "/Instructor3.jpg",
    imagePath: null,
    active: true,
  },
  {
    id: 4,
    name: "Priya Nair",
    role: "Database Platform Consultant",
    specializations: ["Postgres", "Supabase", "Security"],
    experience: "11 years",
    biography:
      "Priya works with teams to model dependable data platforms, secure access layers, and resilient backend workflows.",
    image: "/Instructor4.jpg",
    imagePath: null,
    active: true,
  },
]

type InstructorRow = {
  id: number
  name: string
  role: string
  specializations: string[] | string | null
  experience: string
  biography: string
  image: string | null
  image_path: string | null
  is_active: boolean
  created_at: string | null
  updated_at: string | null
}

function formatSpecializations(
  specializations: InstructorRow["specializations"]
): string[] {
  if (Array.isArray(specializations)) {
    return specializations
      .map((item) => item.trim())
      .filter(Boolean)
  }

  if (typeof specializations === "string") {
    return specializations
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean)
  }

  return []
}

const getCachedInstructors = unstable_cache(async (): Promise<Instructor[]> => {
  const supabase = createPublicSupabaseClient()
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
    .retry(false)
    .eq("is_active", true)
    .order("created_at", { ascending: true })

  if (error) {
    throw new Error(`Failed to retrieve instructors: ${error.message}`)
  }

  if (!data || data.length === 0) {
    return fallbackInstructors
  }

  return (data as InstructorRow[]).map((instructor) => ({
    id: instructor.id,
    name: instructor.name,
    role: instructor.role,
    specializations: formatSpecializations(instructor.specializations),
    experience: instructor.experience,
    biography: instructor.biography,
    image: instructor.image ?? undefined,
    imagePath: instructor.image_path,
    active: instructor.is_active,
    createdAt: instructor.created_at ?? undefined,
    updatedAt: instructor.updated_at ?? undefined,
  }))
}, ["public-instructors-v1"], {
  revalidate: 300,
  tags: [INSTRUCTORS_CACHE_TAG],
})

export async function getInstructors(): Promise<Instructor[]> {
  try {
    return await getCachedInstructors()
  } catch (error) {
    console.error(error)
    return fallbackInstructors
  }
}
