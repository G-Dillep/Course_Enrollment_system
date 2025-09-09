/**
 * SVG Donut Chart Component
 * Simple donut chart for poll results visualization
 */

interface SVGDonutProps {
  data: Record<string, number>
  labels: Record<string, string>
  size?: number
}

export default function SVGDonut({ data, labels, size = 120 }: SVGDonutProps) {
  const total = Object.values(data).reduce((sum, count) => sum + count, 0)

  if (total === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width: size, height: size }}>
        <div className="text-app-muted text-sm">No data</div>
      </div>
    )
  }

  const radius = 45
  const strokeWidth = 10
  const center = size / 2
  const circumference = 2 * Math.PI * radius

  const colors = {
    live: "#3b82f6",
    "self-paced": "#10b981",
    weekend: "#8b5cf6",
  }

  let cumulativePercentage = 0
  const segments = Object.entries(data).map(([key, count]) => {
    const percentage = count / total
    const strokeDasharray = `${percentage * circumference} ${circumference}`
    const strokeDashoffset = -cumulativePercentage * circumference

    cumulativePercentage += percentage

    return {
      key,
      count,
      percentage,
      strokeDasharray,
      strokeDashoffset,
      color: colors[key as keyof typeof colors] || "#6b7280",
    }
  })

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle cx={center} cy={center} r={radius} fill="none" stroke="#e5e7eb" strokeWidth={strokeWidth} />

        {/* Data segments */}
        {segments.map((segment) => (
          <circle
            key={segment.key}
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={segment.color}
            strokeWidth={strokeWidth}
            strokeDasharray={segment.strokeDasharray}
            strokeDashoffset={segment.strokeDashoffset}
            strokeLinecap="round"
            className="app-transition"
            style={{ transitionDuration: "1s" }}
          />
        ))}
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-app-text">{total}</div>
          <div className="text-xs text-app-muted">responses</div>
        </div>
      </div>
    </div>
  )
}
