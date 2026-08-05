import type { EnrollmentTrend } from "@/data/dashboard"

export default function EnrollmentChart({
  trend,
}: {
  trend: EnrollmentTrend[]
}) {
  const maxCount = Math.max(1, ...trend.map((d) => d.count))
  const svgW = 400
  const svgH = 200
  const padL = 40
  const padR = 20
  const padT = 20
  const padB = 35
  const plotW = svgW - padL - padR
  const plotH = svgH - padT - padB

  const points = trend.map((d, i) => {
    const x = padL + (i / Math.max(1, trend.length - 1)) * plotW
    const y = padT + plotH - (d.count / maxCount) * plotH
    return { x, y, label: d.month, count: d.count }
  })

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ")
  const areaPoints = `${padL},${padT + plotH} ${linePoints} ${padL + plotW},${padT + plotH}`

  const yTicks = 5
  const yTickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    Math.round((i / yTicks) * maxCount),
  )

  return (
    <div className="dash-chart">
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="dash-chart-svg"
        role="img"
        aria-label="Enrollment trend line chart"
      >
        {yTickValues.map((val) => {
          const y = padT + plotH - (val / maxCount) * plotH
          return (
            <line
              key={val}
              x1={padL}
              y1={y}
              x2={padL + plotW}
              y2={y}
              className="dash-chart-grid"
            />
          )
        })}

        {yTickValues.map((val) => {
          const y = padT + plotH - (val / maxCount) * plotH
          return (
            <text
              key={val}
              x={padL - 8}
              y={y + 4}
              className="dash-chart-axis-label"
              textAnchor="end"
            >
              {val}
            </text>
          )
        })}

        <polygon points={areaPoints} className="dash-chart-area" />
        <polyline points={linePoints} className="dash-chart-line" />

        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4" className="dash-chart-dot" />
            <title>{`${p.label}: ${p.count} enrollments`}</title>
          </g>
        ))}

        {points.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={svgH - 8}
            className="dash-chart-axis-label"
            textAnchor="middle"
          >
            {p.label.split(" ")[0]}
          </text>
        ))}
      </svg>
    </div>
  )
}
