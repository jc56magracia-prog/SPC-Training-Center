import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { getCourses } from "@/data/courses"
import CourseCarousel from "./CourseCarousel"

export default async function FeaturedCourses() {
  const courses = await getCourses()
  const featured = courses.filter((course) => course.featured).slice(0, 6)
  const displayed = featured.length > 0 ? featured : courses.slice(0, 6)

  return (
    <section className="section-shell section-programs">
      <div className="container-page">
        <div className="section-heading split-heading" data-reveal-group>
          <div>
            <p className="eyebrow">Selected learning paths</p>
            <h2>Programs designed for the way technology teams work.</h2>
          </div>
          <div>
            <p>
              Build a strong foundation, practice with realistic projects, and
              receive feedback from professionals who understand delivery.
            </p>
            <Link href="/courses" className="text-link">View full catalog <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>

        <div className="reveal">
          {displayed.length > 0 ? (
            <CourseCarousel courses={displayed} ariaLabel="Featured technology programs" />
          ) : (
            <div className="empty-state">Featured programs will appear here when the catalog is connected.</div>
          )}
        </div>
      </div>
    </section>
  )
}
