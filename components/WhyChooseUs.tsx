import {
  BadgeCheck,
  CalendarDays,
  FolderKanban,
  UsersRound,
  type LucideIcon,
} from "lucide-react"

const features: { number: string; title: string; description: string; icon: LucideIcon }[] = [
  { number: "01", title: "Practitioner mentors", description: "Learn with professionals who design, build, and deliver real systems.", icon: UsersRound },
  { number: "02", title: "Applied projects", description: "Turn each concept into a practical artifact you can explain and improve.", icon: FolderKanban },
  { number: "03", title: "Flexible structure", description: "Follow clear milestones with schedules designed around working learners.", icon: CalendarDays },
  { number: "04", title: "Recognized progress", description: "Complete assessed work and earn credentials grounded in demonstrated skills.", icon: BadgeCheck },
]

export default function WhyChooseUs() {
  return (
    <section className="section-shell why-section">
      <div className="container-page">
        <div className="section-heading centered-heading" data-reveal>
          <p className="eyebrow">Designed for progress</p>
          <h2>A better way to build practical technology capability.</h2>
          <p>Everything in the learning experience has a job: clarify, practice, review, or demonstrate.</p>
        </div>

        <div className="feature-grid" data-reveal-group>
          {features.map(({ number, title, description, icon: Icon }) => (
            <article key={title} className="feature-card">
              <div><Icon aria-hidden="true" /><span>{number}</span></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
