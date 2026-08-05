import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const points = ["Advisor-supported onboarding", "Flexible learning options", "Project-focused programs"]

export default function CTA() {
  return (
    <section className="section-shell final-cta-section">
      <div className="container-page final-cta">
        <div className="final-cta-grid" data-parallax="0.03" aria-hidden="true" />
        <div className="final-cta-copy" data-reveal="right">
          <p className="eyebrow">Your next step</p>
          <h2>Turn your interest in technology into forward momentum.</h2>
          <p>Choose a focused program and build useful skills with structure, feedback, and support.</p>
        </div>
        <div className="final-cta-actions" data-reveal="left">
          <div>
            {points.map((point) => <span key={point}><CheckCircle2 aria-hidden="true" /> {point}</span>)}
          </div>
          <Link href="/enroll" className="primary-button">Start your application <ArrowRight aria-hidden="true" /></Link>
          <Link href="/courses" className="text-link">Compare programs</Link>
        </div>
      </div>
    </section>
  )
}
