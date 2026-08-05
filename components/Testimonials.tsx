import LazyTestimonials from "@/components/LazyTestimonials"

export default function Testimonials() {
  return (
    <section className="section-shell testimonial-section">
      <div className="container-page">
        <div className="section-heading split-heading" data-reveal-group>
          <div>
            <p className="eyebrow">Learner perspectives</p>
            <h2>Progress you can hear in their stories.</h2>
          </div>
          <p>
            Experiences from learners who turned structured practice into
            stronger work and new opportunities.
          </p>
        </div>

        <div className="flex justify-center" data-reveal>
          <LazyTestimonials />
        </div>
      </div>
    </section>
  )
}
