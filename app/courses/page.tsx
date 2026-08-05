import type { Metadata } from "next"
import { BookOpenCheck, BriefcaseBusiness, Laptop2 } from "lucide-react"

import CourseSearch from "@/components/CourseSearch"
import { getCourses } from "@/data/courses"

export const metadata: Metadata = {
  title: "Technology Programs",
  description: "Explore practical, mentor-led technology programs for modern software, data, and IT careers.",
}

export default async function CoursesPage() {
  const courses = await getCourses()

  return (
    <div className="catalog-page">
      <section className="catalog-hero">
        <div className="tech-grid" aria-hidden="true" />
        <div className="container-page catalog-hero-layout" data-reveal-group>
          <div>
            <p className="section-badge"><span /> Program catalog</p>
            <h1>Find the pathway that moves your skills forward.</h1>
            <p>Focused courses, guided project work, and experienced mentors for learners building capability in modern technologies.</p>
          </div>
          <div className="catalog-hero-notes" data-parallax="0.025">
            <span><Laptop2 aria-hidden="true" /><strong>Applied learning</strong><small>Practice in every module</small></span>
            <span><BookOpenCheck aria-hidden="true" /><strong>Clear pathways</strong><small>From foundation to project</small></span>
            <span><BriefcaseBusiness aria-hidden="true" /><strong>Career relevance</strong><small>Skills modern teams use</small></span>
          </div>
        </div>
      </section>

      <div className="container-page">
        {courses.length > 0 ? (
          <CourseSearch courses={courses} />
        ) : (
          <div className="catalog-section"><div className="empty-state">The program catalog is temporarily unavailable. Please contact an advisor for current options.</div></div>
        )}
      </div>
    </div>
  )
}
