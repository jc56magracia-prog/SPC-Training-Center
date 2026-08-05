import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, Cpu, Workflow } from "lucide-react"

const benefits = [
  "Mentor-led technical practice",
  "Career-aligned learning paths",
  "Portfolio-ready project work",
]

export default function AboutSection() {
  return (
    <section className="section-shell home-about">
      <div className="container-page about-layout">
        <div className="about-visual reveal" data-parallax="0.025" data-scroll-sticky>
          <div className="about-image">
            <Image
              src="/about.webp"
              alt="An instructor guiding learners through a hands-on technology lab"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading="lazy"
            />
          </div>
          <div className="about-image-label"><Cpu aria-hidden="true" /> Hands-on learning environment</div>
          <div className="about-index"><span>08+</span> years building capability</div>
        </div>

        <div className="about-copy reveal" data-reveal="left">
          <p className="eyebrow">The SPC approach</p>
          <h2>Professional learning connected to real work.</h2>
          <p className="about-lead">
            We turn technical concepts into capabilities learners can use,
            explain, and demonstrate with confidence.
          </p>
          <p>
            Short briefings, guided labs, project reviews, and clear milestones
            create a learning experience that stays focused on workplace outcomes.
          </p>

          <div className="about-benefits" data-reveal-group>
            {benefits.map((benefit, index) => (
              <div key={benefit}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Check aria-hidden="true" />
                <strong>{benefit}</strong>
              </div>
            ))}
          </div>

          <Link href="/about" className="text-link">
            Discover our training model <ArrowUpRight aria-hidden="true" />
          </Link>
          <div className="about-process-note"><Workflow aria-hidden="true" /> Learn. Apply. Review. Demonstrate.</div>
        </div>
      </div>
    </section>
  )
}
