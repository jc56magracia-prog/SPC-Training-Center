import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Clock3, Star, Users } from "lucide-react"

import type { Course } from "@/data/types"

type CourseCardProps = {
  course: Course
  spotlight?: boolean
}

export default function CourseCard({ course, spotlight = false }: CourseCardProps) {
  return (
    <article className={`course-card group ${spotlight ? "course-card-spotlight" : ""}`}>
      <Link
        href={`/courses/${course.id}`}
        className="course-card-media"
        aria-label={`View ${course.title}`}
      >
        <Image
          src={course.image}
          alt=""
          width={720}
          height={440}
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAkA4JYgCdAEO/hepgAAAABJRU5ErkJggg=="
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="course-card-category">{course.category}</span>
        <span className="course-card-level">{course.level}</span>
      </Link>

      <div className="course-card-body">
        <div className="course-card-metrics" aria-label="Course information">
          <span><Star aria-hidden="true" /> {course.rating || "New"}</span>
          <span><Users aria-hidden="true" /> {course.students.toLocaleString()}</span>
          <span><Clock3 aria-hidden="true" /> {course.duration}</span>
        </div>

        <h3>
          <Link href={`/courses/${course.id}`}>{course.title}</Link>
        </h3>

        <p className="course-card-description">{course.shortDescription}</p>

        <div className="course-card-footer">
          <div>
            <span>Led by</span>
            <strong>{course.instructor}</strong>
          </div>
          <Link href={`/courses/${course.id}`} aria-label={`Explore ${course.title}`}>
            Explore <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
