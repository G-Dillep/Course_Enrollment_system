/**
 * SVG Bar Chart Component
 * Simple horizontal bar chart for course popularity visualization
 */

interface SVGBarChartProps {
  data: Record<string, number>
  width?: number
  height?: number
}

export default function SVGBarChart({ data, width = 300, height = 200 }: SVGBarChartProps) {
  const entries = Object.entries(data).sort(([, a], [, b]) => b - a)
  const maxValue = Math.max(...Object.values(data))

  if (maxValue === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width, height }}>
        <div className="text-gray-400 text-sm">No data</div>
      </div>
    )
  }

  const barHeight = 28 // Increased bar height for better text visibility
  const barSpacing = 10 // Increased spacing between bars
  const labelWidth = 150 // Increased label width to accommodate longer course names
  const chartWidth = width - labelWidth - 80
  const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#6b7280"]

  return (
    <div style={{ width, height }}>
      <svg width={width} height={height}>
        {entries.map(([course, count], index) => {
          const barWidth = (count / maxValue) * chartWidth
          const y = index * (barHeight + barSpacing) + 20
          const color = colors[index % colors.length]

          const textInsideBar = barWidth > 60
          const textX = textInsideBar ? labelWidth + barWidth - 8 : labelWidth + barWidth + 8
          const textAnchor = textInsideBar ? "end" : "start"
          const textColor = textInsideBar ? "#FFFFFF" : "#FFFFFF" // Changed to white for better contrast

          return (
            <g key={course}>
              <g className="group cursor-pointer">
                {/* Course label */}
                <text
                  x={labelWidth - 8}
                  y={y + barHeight / 2}
                  textAnchor="end"
                  dominantBaseline="middle"
                  fill="#FFFFFF" // Changed to white for better visibility
                  className="text-base font-semibold group-hover:fill-blue-300 transition-colors duration-300" // Increased font size and weight
                >
                  {course.length > 18 ? `${course.substring(0, 18)}...` : course} {/* Increased character limit */}
                </text>
                {/* Bar background */}
                <rect x={labelWidth} y={y} width={chartWidth} height={barHeight} fill="#21262D" rx={6} />{" "}
                {/* Increased border radius */}
                {/* Bar */}
                <rect
                  x={labelWidth}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={color}
                  rx={6} // Increased border radius
                  className="transition-all duration-300 ease-out group-hover:opacity-90 group-hover:brightness-110"
                />
                <text
                  x={textX}
                  y={y + barHeight / 2}
                  textAnchor={textAnchor}
                  dominantBaseline="middle"
                  fill={textColor}
                  className="text-base font-bold group-hover:font-extrabold transition-all duration-300" // Increased font size
                  style={{ textShadow: textInsideBar ? "2px 2px 4px rgba(0,0,0,0.7)" : "1px 1px 2px rgba(0,0,0,0.5)" }} // Enhanced text shadow
                >
                  {count}
                </text>
                {course.length > 18 && (
                  <foreignObject
                    x={labelWidth - 220} // Adjusted positioning
                    y={y - 40} // Moved tooltip higher
                    width="210"
                    height="35"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  >
                    <div className="bg-gray-800 text-white text-sm px-4 py-2 rounded-lg shadow-xl border border-gray-600 whitespace-nowrap">
                      {" "}
                      {/* Enhanced tooltip styling */}
                      {course}
                      <div className="absolute top-full left-8 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                    </div>
                  </foreignObject>
                )}
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
