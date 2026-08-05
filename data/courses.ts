import "server-only"

import { unstable_cache } from "next/cache"

import type { Course } from "@/data/types"
import { COURSES_CACHE_TAG } from "@/lib/cache-tags"
import { createPublicSupabaseClient } from "@/lib/supabase/public"

export type CourseDatabaseRow = {
  id: number
  title: string
  category: string
  short_description: string | null
  description: string
  instructor: string
  instructor_role: string | null
  instructor_bio: string | null
  duration: string
  level: string
  students: number | null
  rating: number | string | null
  image: string
  image_path?: string | null
  objectives: string[] | null
  modules: string[] | null
  requirements: string[] | null
  featured: boolean | null
  created_at: string | null

  file_name?: string | null
  file_path?: string | null
  file_url?: string | null
  file_type?: string | null
  file_size?: number | null
}

export const COURSE_PUBLIC_SELECT = `
  id, title, category, short_description, description, instructor,
  instructor_role, instructor_bio, duration, level, students, rating,
  image, objectives, modules, requirements, featured, created_at
`

export function convertCourse(
  row: CourseDatabaseRow
): Course {
  return {
    id: Number(row.id),
    title: row.title,
    category: row.category,
    shortDescription:
      row.short_description ??
      row.description.slice(0, 160),
    description: row.description,
    instructor: row.instructor,
    instructorRole:
      row.instructor_role ?? "",
    instructorBio:
      row.instructor_bio ?? "",
    duration: row.duration,
    level: row.level,
    students: row.students ?? 0,
    rating: Number(row.rating ?? 0),
    image: row.image,
    imagePath: row.image_path ?? undefined,
    objectives: row.objectives ?? [],
    modules: row.modules ?? [],
    requirements: row.requirements ?? [],
    featured: row.featured ?? false,
    createdAt:
      row.created_at ?? undefined,

    fileName:
      row.file_name ?? undefined,
    filePath:
      row.file_path ?? undefined,
    fileUrl:
      row.file_url ?? undefined,
    fileType:
      row.file_type ?? undefined,
    fileSize:
      row.file_size ?? undefined,
  }
}

const getCachedCourses = unstable_cache(async (): Promise<Course[]> => {
  const supabase = createPublicSupabaseClient()
  let { data, error } = await supabase
    .from("courses")
    .select(COURSE_PUBLIC_SELECT)
    .retry(false)
    .is("archived_at", null)
    .order("id", {
      ascending: true,
    })

  if (error?.message.includes("archived_at")) {
    const fallback = await supabase
      .from("courses")
      .select(COURSE_PUBLIC_SELECT)
      .retry(false)
      .order("id", { ascending: true })
    data = fallback.data
    error = fallback.error
  }

  if (error) {
    throw new Error(`Failed to retrieve courses: ${error.message}`)
  }

  return (
    data as CourseDatabaseRow[]
  ).map(convertCourse)
}, ["public-course-catalog-v1"], {
  revalidate: 300,
  tags: [COURSES_CACHE_TAG],
})

export async function getCourses(): Promise<Course[]> {
  try {
    return await getCachedCourses()
  } catch (error) {
    console.error(error)
    return []
  }
}

export async function getCourseById(
  courseID: string | number
): Promise<Course | null> {
  const numericCourseID = Number(courseID)

  if (
    !Number.isInteger(numericCourseID) ||
    numericCourseID <= 0
  ) {
    return null
  }

  try {
    const supabase = createPublicSupabaseClient()
    let { data, error } = await supabase
      .from("courses")
      .select(COURSE_PUBLIC_SELECT)
      .retry(false)
      .eq("id", numericCourseID)
      .is("archived_at", null)
      .single()

    if (error?.message.includes("archived_at")) {
      const fallback = await supabase
        .from("courses")
        .select(COURSE_PUBLIC_SELECT)
        .retry(false)
        .eq("id", numericCourseID)
        .single()
      data = fallback.data
      error = fallback.error
    }

    if (error || !data) return null
    return convertCourse(data as CourseDatabaseRow)
  } catch {
    const courses = await getCourses()
    return courses.find((c) => c.id === numericCourseID) ?? null
  }
}

export async function getRelatedCourses(
  course: Course
): Promise<Course[]> {
  const courses = await getCourses()
  return courses
    .filter(
      (candidate) =>
        candidate.category === course.category && candidate.id !== course.id,
    )
    .slice(0, 3)
}
