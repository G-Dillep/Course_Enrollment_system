"use client"

import { useState } from "react"
import type { Registration } from "../../utils/storage"
import ModernBarChart from "./ModernBarChart"

interface AnalyticsViewProps {
  registrations: Registration[]
  onViewRegistration?: (registration: Registration) => void
}

export default function AnalyticsView({ registrations, onViewRegistration }: AnalyticsViewProps) {
  const [hoveredStat, setHoveredStat] = useState<string | null>(null)
  const [hoveredFormat, setHoveredFormat] = useState<string | null>(null)

  const pollData = registrations.reduce(
    (acc, reg) => {
      acc[reg.pollAnswer] = (acc[reg.pollAnswer] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const courseData = registrations.reduce(
    (acc, reg) => {
      acc[reg.course] = (acc[reg.course] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  const recentRegistrations = registrations.filter((reg) => new Date(reg.createdAt) >= sevenDaysAgo).length

  const today = new Date()
  const upcomingRegistrations = registrations.filter((reg) => new Date(reg.preferredStartDate) >= today).length

  const learningFormatData = [
    {
      id: "live",
      value: pollData.live || 0,
      total: registrations.length,
      label: "Live Sessions",
      color: "#3B82F6",
      bgColor: "#1E3A8A",
      description: "Interactive live instructor sessions",
    },
    {
      id: "self-paced",
      value: pollData["self-paced"] || 0,
      total: registrations.length,
      label: "Self-Paced",
      color: "#10B981",
      bgColor: "#065F46",
      description: "Learn at your own pace with videos",
    },
    {
      id: "weekend",
      value: pollData.weekend || 0,
      total: registrations.length,
      label: "Weekend",
      color: "#EC4899",
      bgColor: "#BE185D",
      description: "Intensive weekend bootcamps",
    },
  ]

  const statCards = [
    {
      id: "total",
      value: registrations.length,
      label: "Total Registrations",
      icon: "👥",
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-500/15 to-blue-600/10",
      hoverShadow: "hover:shadow-blue-500/25",
      description: "All time registrations",
    },
    {
      id: "recent",
      value: recentRegistrations,
      label: "Last 7 Days",
      icon: "📈",
      gradient: "from-emerald-500 to-emerald-600",
      bgGradient: "from-emerald-500/15 to-emerald-600/10",
      hoverShadow: "hover:shadow-emerald-500/25",
      description: "Recent activity surge",
    },
    {
      id: "upcoming",
      value: upcomingRegistrations,
      label: "Upcoming Starts",
      icon: "🚀",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-500/15 to-purple-600/10",
      hoverShadow: "hover:shadow-purple-500/25",
      description: "Future course starts",
    },
    {
      id: "courses",
      value: Object.keys(courseData).length,
      label: "Active Courses",
      icon: "📚",
      gradient: "from-orange-500 to-orange-600",
      bgGradient: "from-orange-500/15 to-orange-600/10",
      hoverShadow: "hover:shadow-orange-500/25",
      description: "Available course options",
    },
  ]

  const CircularProgress = ({
    value,
    total,
    label,
    color,
    bgColor,
    description,
    id,
  }: {
    value: number
    total: number
    label: string
    color: string
    bgColor: string
    description: string
    id: string
  }) => {
    const percentage = total > 0 ? Math.round((value / total) * 100) : 0
    const circumference = 2 * Math.PI * 45
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div
        className="flex flex-col items-center group cursor-pointer relative"
        onMouseEnter={() => setHoveredFormat(id)}
        onMouseLeave={() => setHoveredFormat(null)}
      >
        <div className="relative w-32 h-32 mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" stroke={bgColor} strokeWidth="8" fill="transparent" className="opacity-30" />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke={color}
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out drop-shadow-lg group-hover:stroke-[10]"
              style={{
                filter: `drop-shadow(0 0 ${hoveredFormat === id ? "12px" : "8px"} ${color}40)`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
              {value}
            </div>
            <div className="text-sm text-gray-300 font-medium">{percentage}%</div>
          </div>

          {hoveredFormat === id && (
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg border border-gray-700 whitespace-nowrap z-10">
              {description}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          )}
        </div>
        <div className="text-center">
          <div className="text-white font-semibold text-sm group-hover:text-gray-200 transition-colors duration-300">
            {label}
          </div>
        </div>
      </div>
    )
  }

  const getRegistrationTrendData = () => {
    const last7Days = []
    const today = new Date()

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]

      const count = registrations.filter((reg) => {
        const regDate = new Date(reg.createdAt).toISOString().split("T")[0]
        return regDate === dateStr
      }).length

      last7Days.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        count,
      })
    }

    return last7Days
  }

  const trendData = getRegistrationTrendData()

  return (
    <div className="space-y-8 p-6">
      <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl p-8 rounded-2xl border border-slate-600/40 shadow-2xl">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">Learning Format Preferences</h3>
          <p className="text-gray-400 text-sm">Real-time enrollment distribution across different learning formats</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center max-w-4xl mx-auto">
          {learningFormatData.map((format, index) => (
            <div key={format.id} style={{ animationDelay: `${index * 200}ms` }}>
              <CircularProgress
                value={format.value}
                total={format.total}
                label={format.label}
                color={format.color}
                bgColor={format.bgColor}
                description={format.description}
                id={format.id}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Registration Trends */}
        <div className="bg-gradient-to-br from-slate-800/50 via-slate-700/40 to-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-500/40 shadow-2xl hover:shadow-blue-500/20 transition-all duration-700 hover:border-blue-400/50">
          <div className="p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/8 via-transparent to-purple-500/8 opacity-0 hover:opacity-100 transition-opacity duration-700" />

            <div className="flex items-center justify-between mb-6 relative z-10">
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent mb-1">
                  Registration Trends
                </h3>
                <p className="text-gray-300 text-xs">Daily activity over 7 days</p>
              </div>
              <div className="text-blue-400 text-xs font-medium">Last 7 Days</div>
            </div>

            <div className="flex justify-center relative z-10">
              <div className="w-full">
                <svg width="100%" height="250" viewBox="0 0 400 250" className="overflow-visible">
                  <defs>
                    <linearGradient id="trendGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>

                  {/* Grid lines */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <line
                      key={i}
                      x1="40"
                      y1={40 + i * 35}
                      x2="360"
                      y2={40 + i * 35}
                      stroke="#374151"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  ))}

                  {/* Y-axis labels */}
                  {[0, 1, 2, 3, 4].map((i) => {
                    const maxCount = Math.max(...trendData.map((d) => d.count), 1)
                    const value = Math.round(((4 - i) * maxCount) / 4)
                    return (
                      <text
                        key={i}
                        x="35"
                        y={45 + i * 35}
                        fill="#9CA3AF"
                        fontSize="10"
                        textAnchor="end"
                        dominantBaseline="middle"
                      >
                        {value}
                      </text>
                    )
                  })}

                  {/* Trend line and area */}
                  {(() => {
                    const maxCount = Math.max(...trendData.map((d) => d.count), 1)
                    const points = trendData.map((d, i) => {
                      const x = 40 + i * (320 / (trendData.length - 1))
                      const y = 180 - (d.count / maxCount) * 140
                      return { x, y, count: d.count }
                    })

                    const pathData = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")
                    const areaData = `M 40 180 ${pathData} L 360 180 Z`

                    return (
                      <>
                        {/* Area under curve */}
                        <path d={areaData} fill="url(#trendGradient)" className="transition-all duration-1000" />

                        {/* Trend line */}
                        <path
                          d={pathData}
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth="2"
                          className="transition-all duration-1000 drop-shadow-lg"
                          style={{ filter: "drop-shadow(0 0 6px #3B82F640)" }}
                        />

                        {/* Data points */}
                        {points.map((point, i) => (
                          <g key={i}>
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r="4"
                              fill="#3B82F6"
                              stroke="#FFFFFF"
                              strokeWidth="2"
                              className="hover:r-6 transition-all duration-300 cursor-pointer drop-shadow-lg"
                              style={{ filter: "drop-shadow(0 0 4px #3B82F640)" }}
                            />
                            <text
                              x={point.x}
                              y={point.y - 12}
                              fill="#E6EDF3"
                              fontSize="10"
                              textAnchor="middle"
                              className="font-semibold opacity-0 hover:opacity-100 transition-opacity duration-300"
                            >
                              {point.count}
                            </text>
                          </g>
                        ))}
                      </>
                    )
                  })()}

                  {/* X-axis labels */}
                  {trendData.map((d, i) => (
                    <text
                      key={i}
                      x={40 + i * (320 / (trendData.length - 1))}
                      y="200"
                      fill="#9CA3AF"
                      fontSize="10"
                      textAnchor="middle"
                      className="font-medium"
                    >
                      {d.date}
                    </text>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Course Popularity */}
        <div className="bg-gradient-to-br from-slate-800/50 via-slate-700/40 to-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-500/40 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-700 hover:border-emerald-400/50">
          <div className="p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-teal-500/8 opacity-0 hover:opacity-100 transition-opacity duration-700" />

            <div className="flex items-center justify-between mb-6 relative z-10">
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent mb-1">
                  Course Popularity
                </h3>
                <p className="text-gray-300 text-xs">Enrollment distribution</p>
              </div>
              <div className="text-emerald-400 text-xs font-medium">{Object.keys(courseData).length} Courses</div>
            </div>

            <div className="flex justify-center relative z-10">
              <div className="relative group">
                <ModernBarChart
                  data={courseData}
                  width={350}
                  height={Math.max(200, Object.keys(courseData).length * 60 + 100)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/15 via-teal-500/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced stat cards with better hover effects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={stat.id}
            onMouseEnter={() => setHoveredStat(stat.id)}
            onMouseLeave={() => setHoveredStat(null)}
            className={`relative bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 transition-all duration-500 cursor-pointer group hover:scale-[1.02] hover:shadow-2xl ${stat.hoverShadow} ${
              hoveredStat === stat.id ? "shadow-2xl border-white/20" : "shadow-lg"
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div
              className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-all duration-500`}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl transform group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div
                  className={`w-3 h-3 rounded-full bg-gradient-to-r ${stat.gradient} animate-pulse group-hover:animate-none group-hover:scale-125 transition-transform duration-300`}
                />
              </div>

              <div
                className={`text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300`}
              >
                {stat.value}
              </div>

              <div className="text-sm text-gray-300 font-medium tracking-wide">{stat.label}</div>

              {hoveredStat === stat.id && (
                <div className="absolute bottom-3 right-3 text-xs text-gray-400 animate-pulse">{stat.description}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity section remains the same */}
      <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl p-8 rounded-2xl border border-slate-600/40 shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">Recent Activity</h3>
            <p className="text-gray-400 text-sm">Latest course registrations</p>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50" />
            <span className="font-medium">Live Updates</span>
          </div>
        </div>

        <div className="space-y-4">
          {registrations
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 8)
            .map((reg, index) => (
              <div
                key={reg.id}
                onClick={() => onViewRegistration?.(reg)}
                className="flex items-center justify-between p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group border border-white/10 hover:border-white/20 hover:shadow-lg cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center space-x-5">
                  <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full group-hover:scale-125 transition-transform duration-300 shadow-lg" />
                  <div>
                    <div className="text-white font-semibold group-hover:text-emerald-400 transition-colors duration-300 text-lg">
                      {reg.fullName}
                    </div>
                    <div className="text-gray-400 text-sm font-medium">{reg.course}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-gray-200 text-sm font-semibold">
                    {new Date(reg.createdAt).toLocaleDateString()}
                  </div>
                  <div className="text-gray-400 text-xs font-medium">
                    {new Date(reg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {registrations.length > 8 && (
          <div className="mt-6 text-center">
            <button className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-400/40">
              View all {registrations.length} registrations →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
