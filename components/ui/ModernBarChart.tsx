"use client"

import { useState } from "react"

interface ModernBarChartProps {
  data: Record<string, number>
  width?: number
  height?: number
}

export default function ModernBarChart({ data, width = 350, height = 300 }: ModernBarChartProps) {
  const [hoveredBar, setHoveredBar] = useState<string | null>(null)

  const entries = Object.entries(data).sort(([, a], [, b]) => b - a)
  const maxValue = Math.max(...Object.values(data))

  const colors = [
    { bg: "#3B82F6", hover: "#2563EB", glow: "#3B82F6" },
    { bg: "#10B981", hover: "#059669", glow: "#10B981" },
    { bg: "#F59E0B", hover: "#D97706", glow: "#F59E0B" },
    { bg: "#EF4444", hover: "#DC2626", glow: "#EF4444" },
    { bg: "#8B5CF6", hover: "#7C3AED", glow: "#8B5CF6" },
    { bg: "#EC4899", hover: "#DB2777", glow: "#EC4899" },
  ]

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-4">
        {entries.map(([course, count], index) => {
          const percentage = maxValue > 0 ? (count / maxValue) * 100 : 0
          const color = colors[index % colors.length]
          const isHovered = hoveredBar === course

          return (
            <div
              key={course}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredBar(course)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              {/* Course name and count */}
              <div className="flex justify-between items-center mb-2">
                <div className="flex-1 min-w-0">
                  <h4
                    className="text-sm font-semibold text-white truncate group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-200 group-hover:bg-clip-text transition-all duration-300"
                    title={course}
                  >
                    {course}
                  </h4>
                </div>
                <div className="ml-3 flex items-center space-x-2">
                  <span className="text-xs text-gray-400 font-medium">{Math.round(percentage)}%</span>
                  <span
                    className="text-sm font-bold text-white px-2 py-1 rounded-md transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? color.hover : color.bg + "40",
                      color: isHovered ? "#FFFFFF" : color.bg,
                    }}
                  >
                    {count}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative">
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden shadow-inner">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out relative"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: isHovered ? color.hover : color.bg,
                      boxShadow: isHovered
                        ? `0 0 20px ${color.glow}60, inset 0 1px 0 rgba(255,255,255,0.2)`
                        : `0 0 10px ${color.glow}40, inset 0 1px 0 rgba(255,255,255,0.1)`,
                      transform: isHovered ? "scaleY(1.1)" : "scaleY(1)",
                    }}
                  >
                    {/* Animated shine effect */}
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 transform -skew-x-12 transition-transform duration-700"
                      style={{
                        transform: isHovered ? "translateX(100%) skewX(-12deg)" : "translateX(-100%) skewX(-12deg)",
                      }}
                    />
                  </div>
                </div>

                {/* Hover tooltip */}
                {isHovered && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-xl border border-gray-700 whitespace-nowrap z-20 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="font-semibold">{course}</div>
                    <div className="text-gray-300">
                      {count} registrations ({Math.round(percentage)}%)
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary stats */}
      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="flex justify-between items-center text-xs text-gray-400">
          <span>Total Courses: {entries.length}</span>
          <span>Total Registrations: {Object.values(data).reduce((a, b) => a + b, 0)}</span>
        </div>
      </div>
    </div>
  )
}
