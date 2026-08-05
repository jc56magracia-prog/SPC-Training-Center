const stats = [
  ["5,000+", "Learners supported"],
  ["6", "Focused programs"],
  ["4", "Expert mentors"],
  ["95%", "Completion rate"],
] as const

export default function Statistics() {
  return (
    <section className="statistics-strip" aria-label="Training center impact">
      <div className="container-page statistics-grid" data-reveal-group>
        {stats.map(([value, label]) => (
          <div key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
    </section>
  )
}
