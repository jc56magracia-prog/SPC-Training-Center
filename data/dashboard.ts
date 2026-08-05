import "server-only"

import type { Course } from "@/data/types"
import { getCourses } from "@/data/courses"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export type CategoryAnalytics = {
  category: string
  courseCount: number
}

export type EnrollmentTrend = {
  month: string
  count: number
}

export type DashboardAnalytics = {
  totalCourses: number
  featuredCourses: number
  totalStudents: number
  averageRating: number
  categories: CategoryAnalytics[]
  recentCourses: Course[]
  enrollmentTrend: EnrollmentTrend[]
}

export async function getDashboardAnalytics(): Promise<DashboardAnalytics> {
  const supabase = await createServerSupabaseClient()
  const [
    enrollmentCountResult,
    enrollmentDatesResult,
    courses,
  ] = await Promise.all([
    supabase
      .from("enrollments")
      .select("id", { count: "exact", head: true })
      .in("status", ["approved", "completed"]),

    supabase
      .from("enrollments")
      .select("created_at")
      .in("status", ["approved", "completed"])
      .order("created_at", { ascending: true }),

    getCourses(),
  ])

  const totalCourses = courses.length
  const featuredCourses = courses.filter((c) => c.featured).length

  if (enrollmentCountResult.error) {
    console.error(
      "Failed to count enrollments:",
      enrollmentCountResult.error.message
    )
  }

  const averageRating =
    courses.length > 0
      ? courses.reduce(
          (total, course) => total + course.rating,
          0
        ) / courses.length
      : 0

  const categoryMap = new Map<string, number>()

  courses.forEach((course) => {
    const category =
      course.category.trim() || "Uncategorized"

    categoryMap.set(
      category,
      (categoryMap.get(category) ?? 0) + 1
    )
  })

  const categories = Array.from(
    categoryMap.entries()
  )
    .map(([category, courseCount]) => ({
      category,
      courseCount,
    }))
    .sort(
      (firstCategory, secondCategory) =>
        secondCategory.courseCount -
        firstCategory.courseCount
    )

  const enrollmentTrend: EnrollmentTrend[] = []

  if (!enrollmentDatesResult.error && enrollmentDatesResult.data) {
    const monthCounts = new Map<string, number>()
    const monthOrder: string[] = []

    enrollmentDatesResult.data.forEach((row) => {
      if (!row.created_at) return
      const date = new Date(row.created_at)
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      const label = date.toLocaleString("en-US", { month: "short" })
      const displayKey = `${label} ${date.getFullYear()}`

      if (!monthCounts.has(key)) {
        monthCounts.set(key, 0)
        monthOrder.push(key)
      }
      monthCounts.set(key, (monthCounts.get(key) ?? 0) + 1)

      const existing = enrollmentTrend.find((e) => e.month === displayKey)
      if (existing) {
        existing.count++
      } else {
        enrollmentTrend.push({ month: displayKey, count: 1 })
      }
    })

    const orderMap = new Map(monthOrder.map((k, i) => [k, i]))
    enrollmentTrend.sort((a, b) => {
      const dA = new Date(a.month)
      const dB = new Date(b.month)
      const keyA = `${dA.getFullYear()}-${String(dA.getMonth() + 1).padStart(2, "0")}`
      const keyB = `${dB.getFullYear()}-${String(dB.getMonth() + 1).padStart(2, "0")}`
      return (orderMap.get(keyA) ?? 0) - (orderMap.get(keyB) ?? 0)
    })

    if (enrollmentTrend.length > 12) {
      enrollmentTrend.splice(0, enrollmentTrend.length - 12)
    }
  }

  const recentCourses = [...courses]
    .sort((firstCourse, secondCourse) => {
      const firstDate = firstCourse.createdAt
        ? new Date(firstCourse.createdAt).getTime()
        : 0

      const secondDate = secondCourse.createdAt
        ? new Date(secondCourse.createdAt).getTime()
        : 0

      return secondDate - firstDate
    })
    .slice(0, 5)

  return {
    totalCourses,
    featuredCourses,
    totalStudents: enrollmentCountResult.count ?? 0,
    averageRating,
    categories,
    recentCourses,
    enrollmentTrend,
  }
}
