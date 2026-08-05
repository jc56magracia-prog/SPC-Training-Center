import EnrollFormPage from "@/components/EnrollFormPage"
import { getCourses } from "@/data/courses"
import { getViewer } from "@/lib/auth"

type EnrollPageProps = {
  searchParams: Promise<{
    course?: string | string[]
  }>
}

export default async function EnrollPage({ searchParams }: EnrollPageProps) {
  const [courses, viewer, params] = await Promise.all([
    getCourses(),
    getViewer(),
    searchParams,
  ])
  const courseParameter = Array.isArray(params.course)
    ? params.course[0]
    : params.course
  const requestedCourseId = Number(courseParameter)
  const selectedCourseId =
    Number.isInteger(requestedCourseId) && requestedCourseId > 0
      ? requestedCourseId
      : null

  return (
    <EnrollFormPage
      key={selectedCourseId ?? "no-course"}
      courses={courses}
      selectedCourseId={selectedCourseId}
      viewer={{
        email: viewer?.email ?? "",
        fullName: viewer?.fullName ?? "",
      }}
    />
  )
}
