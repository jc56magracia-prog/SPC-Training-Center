import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Clock3,
  GraduationCap,
  ListChecks,
  Star,
  Users,
} from "lucide-react"

import CourseCarousel from "@/components/CourseCarousel"
import {
  getCourseById,
  getRelatedCourses,
} from "@/data/courses"

type CoursePageProps = {
  params: Promise<{
    courseID: string
  }>
}

export const revalidate = 0

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { courseID } = await params
  const course = await getCourseById(courseID)

  return course
    ? {
        title: course.title,
        description: course.shortDescription,
      }
    : {
        title: "Program not found",
      }
}

export default async function CoursePage({
  params,
}: CoursePageProps) {
  const { courseID } = await params
  const course = await getCourseById(courseID)

  if (!course) {
    notFound()
  }

  const relatedCourses =
    await getRelatedCourses(course)

  return (
    <div className="course-detail-page">
      <section className="course-detail-hero">
        <div
          className="tech-grid"
          aria-hidden="true"
        />

        <div className="container-page">
          <Link
            href="/courses"
            className="course-back"
          >
            <ArrowLeft aria-hidden="true" />
            Back to programs
          </Link>

          <div
            className="course-detail-layout"
            data-reveal-group
          >
            <div className="course-detail-copy">
              <p className="section-badge">
                <span />
                {course.category}
              </p>

              <h1>{course.title}</h1>

              <p>{course.description}</p>

              <div
                className="course-detail-metrics"
                data-reveal-group
              >
                <span>
                  <Clock3 aria-hidden="true" />

                  <strong>
                    {course.duration}
                  </strong>

                  <small>Duration</small>
                </span>

                <span>
                  <BarChart3 aria-hidden="true" />

                  <strong>
                    {course.level}
                  </strong>

                  <small>Experience</small>
                </span>

                <span>
                  <Star aria-hidden="true" />

                  <strong>
                    {course.rating || "New"}
                  </strong>

                  <small>Rating</small>
                </span>

                <span>
                  <Users aria-hidden="true" />

                  <strong>
                    {course.students.toLocaleString()}
                  </strong>

                  <small>Learners</small>
                </span>
              </div>
            </div>

            <div
              className="course-detail-visual"
              data-parallax="0.025"
            >
              <Image
                src={course.image}
                alt={course.title}
                width={900}
                height={650}
                priority
              />

              <div>
                <span>Enrollment open</span>

                <strong>
                  Build your next capability.
                </strong>

                <Link
                  href={`/enroll?course=${course.id}`}
                >
                  Apply for this program

                  <ArrowRight
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page course-detail-content">
        <div className="course-detail-main">
          {course.objectives.length > 0 && (
            <section
              className="course-content-section"
              data-reveal
            >
              <p className="eyebrow">
                Learning outcomes
              </p>

              <h2>
                What you will be able to do.
              </h2>

              <div
                className="objective-grid"
                data-reveal-group
              >
                {course.objectives.map(
                  (objective, index) => (
                    <div
                      key={`${objective}-${index}`}
                    >
                      <span>
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      <Check aria-hidden="true" />

                      <p>{objective}</p>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {course.modules.length > 0 && (
            <section
              className="course-content-section"
              data-reveal
            >
              <p className="eyebrow">
                Curriculum
              </p>

              <h2>
                A structured route from concept
                to application.
              </h2>

              <ol
                className="module-list"
                data-reveal-group
              >
                {course.modules.map(
                  (module, index) => (
                    <li
                      key={`${module}-${index}`}
                    >
                      <span>
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      <strong>{module}</strong>

                      <ListChecks
                        aria-hidden="true"
                      />
                    </li>
                  )
                )}
              </ol>
            </section>
          )}

        </div>

        <aside
          className="course-sidebar"
          data-reveal="left"
        >
          <div className="course-mentor-card">
            <GraduationCap aria-hidden="true" />

            <p className="eyebrow">
              Your mentor
            </p>

            <h2>{course.instructor}</h2>

            {course.instructorRole && (
              <strong>
                {course.instructorRole}
              </strong>
            )}

            {course.instructorBio && (
              <p>{course.instructorBio}</p>
            )}
          </div>

          {course.requirements.length > 0 && (
            <div className="course-requirements">
              <h2>Before you begin</h2>

              {course.requirements.map(
                (item) => (
                  <p key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </p>
                )
              )}
            </div>
          )}

          <Link
            href={`/enroll?course=${course.id}`}
            className="primary-button"
          >
            Request enrollment

            <ArrowRight aria-hidden="true" />
          </Link>
        </aside>
      </section>

      {relatedCourses.length > 0 && (
        <section className="section-shell related-programs">
          <div className="container-page">
            <div
              className="section-heading"
              data-reveal
            >
              <p className="eyebrow">
                Continue exploring
              </p>

              <h2>
                Related programs you may also
                like.
              </h2>
            </div>

            <div data-reveal="scale">
              <CourseCarousel
                courses={relatedCourses}
                ariaLabel="Related programs"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
