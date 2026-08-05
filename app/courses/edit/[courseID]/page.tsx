import { redirect } from "next/navigation"

type EditCoursePageProps = {
  params: Promise<{
    courseID: string
  }>
}

export const revalidate = 0

export default async function EditCoursePage({
  params,
}: EditCoursePageProps) {
  const { courseID } = await params
  redirect(`/admin/courses/${courseID}/edit`)
} 
