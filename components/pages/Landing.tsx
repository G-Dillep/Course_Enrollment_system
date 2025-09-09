"use client"

import { useState, useEffect } from "react"

interface LandingProps {
  onNavigate: (page: "register" | "admin") => void
}

export default function Landing({ onNavigate }: LandingProps) {
  const [stats, setStats] = useState({ courses: 0, students: 0, completion: 0 })

  useEffect(() => {
    // Animate stats on load
    const animateStats = () => {
      const targets = { courses: 50, students: 1200, completion: 95 }
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let step = 0
      const timer = setInterval(() => {
        step++
        const progress = step / steps
        const easeOut = 1 - Math.pow(1 - progress, 3)

        setStats({
          courses: Math.floor(targets.courses * easeOut),
          students: Math.floor(targets.students * easeOut),
          completion: Math.floor(targets.completion * easeOut),
        })

        if (step >= steps) clearInterval(timer)
      }, stepDuration)
    }

    const timer = setTimeout(animateStats, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="pt-16" style={{ backgroundColor: "#0D1117" }}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse"
            style={{ backgroundColor: "rgba(88, 166, 255, 0.1)" }}
          ></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000"
            style={{ backgroundColor: "rgba(247, 120, 186, 0.1)" }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  background: "linear-gradient(135deg, #58A6FF, #F778BA, #58A6FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Master Your
              </span>
              <br />
              <span style={{ color: "#C9D1D9" }}>Learning Journey</span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: "#8B949E" }}>
              Professional course enrollment platform designed for advanced developers. Experience seamless registration
              with intelligent analytics and modern design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={() => onNavigate("register")}
                className="px-8 py-4 font-semibold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #58A6FF, #F778BA)",
                  color: "#FFFFFF",
                  boxShadow: "0 10px 25px rgba(88, 166, 255, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
                }}
              >
                Start Registration →
              </button>
              <button
                onClick={() => onNavigate("admin")}
                className="px-8 py-4 font-semibold rounded-xl border-2 transition-all duration-300"
                style={{
                  backgroundColor: "#161B22",
                  color: "#C9D1D9",
                  borderColor: "#30363D",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#21262D"
                  e.currentTarget.style.borderColor = "#58A6FF"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#161B22"
                  e.currentTarget.style.borderColor = "#30363D"
                }}
              >
                Admin Dashboard
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#58A6FF" }}>
                  {stats.courses}+
                </div>
                <div style={{ color: "#8B949E" }}>Active Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#F778BA" }}>
                  {stats.students.toLocaleString()}+
                </div>
                <div style={{ color: "#8B949E" }}>Students Enrolled</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#58A6FF" }}>
                  {stats.completion}%
                </div>
                <div style={{ color: "#8B949E" }}>Completion Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 rounded-full flex justify-center" style={{ borderColor: "#8B949E" }}>
            <div className="w-1 h-3 rounded-full mt-2 animate-pulse" style={{ backgroundColor: "#8B949E" }}></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20" style={{ backgroundColor: "rgba(22, 27, 34, 0.3)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: "#C9D1D9" }}>
              Why Choose CourseEnroll?
            </h2>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: "#8B949E" }}>
              Built for modern developers who demand excellence in every interaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Lightning Fast",
                description: "Optimized performance with smooth animations and instant feedback",
              },
              {
                icon: "📊",
                title: "Advanced Analytics",
                description: "Real-time insights with interactive charts and comprehensive reporting",
              },
              {
                icon: "🎨",
                title: "Modern Design",
                description: "Professional dark theme with glass morphism and gradient effects",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl hover:scale-105 transition-all duration-300 text-center border"
                style={{
                  backgroundColor: "rgba(22, 27, 34, 0.8)",
                  backdropFilter: "blur(10px)",
                  borderColor: "#30363D",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: "#C9D1D9" }}>
                  {feature.title}
                </h3>
                <p className="leading-relaxed" style={{ color: "#8B949E" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
