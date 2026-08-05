import type { Course } from "@/data/types"
import CourseCard from "./CourseCard"
import SpotlightCarousel from "./SpotlightCarousel"

type CourseCarouselProps = {
  courses: Course[]
  ariaLabel?: string
}

export default function CourseCarousel({
  courses,
  ariaLabel = "Featured courses",
}: CourseCarouselProps) {
  if (courses.length === 0) {
    return <div className="empty-state">No courses are currently available.</div>
  }

  return (
    <SpotlightCarousel
      labels={courses.map((course) => course.title)}
      ariaLabel={ariaLabel}
      variant="course"
    >
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} spotlight />
      ))}
    </SpotlightCarousel>
  )
}
