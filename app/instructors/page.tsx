import type { Metadata } from "next"
import { BadgeCheck, MessagesSquare, Workflow } from "lucide-react"

import InstructorCarousel from "@/components/InstructorCarousel"
import { getInstructors } from "@/data/instructors"
import "./instructors.css"

export const metadata: Metadata = {
  title: "Technology Mentors",
  description: "Meet the engineers, architects, and practitioners leading SPC technology programs.",
}

export default async function InstructorsPage() {
  const instructors = await getInstructors()
  return (
    <div className="mentors-page">
      <section className="mentors-hero">
        <div className="tech-grid" aria-hidden="true" />
        <div className="container-page mentors-intro" data-reveal-group>
          <div>
            <p className="section-badge"><span /> Practitioner-led learning</p>
            <h1>Learn from people who build real technology.</h1>
            <p>Our mentors bring current engineering practice, clear feedback, and workplace context into every program.</p>
          </div>
          <div className="mentor-principles" data-reveal-group data-parallax="0.02">
            <span><BadgeCheck aria-hidden="true" /> Proven experience</span>
            <span><Workflow aria-hidden="true" /> Applied instruction</span>
            <span><MessagesSquare aria-hidden="true" /> Direct feedback</span>
          </div>
        </div>
      </section>

      <section className="container-page mentors-carousel-section" data-reveal="scale">
        <InstructorCarousel instructors={instructors} />
      </section>
    </div>
  )
}
