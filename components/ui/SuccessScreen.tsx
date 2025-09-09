"use client"

/**
 * Success Screen Component - Modern Completion Experience
 * Enhanced success screen with better completion flow and modern animations
 */

import { useEffect, useState } from "react"
import { getRegistrations } from "../../utils/storage"
import SVGDonut from "./SVGDonut"

interface SuccessScreenProps {
  onViewAdmin: () => void
  onStartOver: () => void
  pollAnswer: "live" | "self-paced" | "weekend"
}

export default function SuccessScreen({ onViewAdmin, onStartOver, pollAnswer }: SuccessScreenProps) {
  const [showConfetti, setShowConfetti] = useState(true)
  const [pollData, setPollData] = useState<Record<string, number>>({})
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Stagger content appearance
    const contentTimer = setTimeout(() => setShowContent(true), 500)
    const confettiTimer = setTimeout(() => setShowConfetti(false), 4000)

    // Calculate poll distribution
    const registrations = getRegistrations()
    const counts = registrations.reduce(
      (acc, reg) => {
        acc[reg.pollAnswer] = (acc[reg.pollAnswer] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    setPollData(counts)

    return () => {
      clearTimeout(contentTimer)
      clearTimeout(confettiTimer)
    }
  }, [])

  const total = Object.values(pollData).reduce((sum, count) => sum + count, 0)
  const pollLabels = {
    live: "Live Instructor",
    "self-paced": "Self-Paced Video",
    weekend: "Weekend Intensive",
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-[#161B22] backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-[#30363D] text-center relative overflow-hidden">
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 80 }, (_, i) => (
              <div
                key={i}
                className={`absolute w-3 h-3 rounded-full animate-bounce ${
                  i % 4 === 0
                    ? "bg-[#58A6FF]"
                    : i % 4 === 1
                      ? "bg-[#FF6B6B]"
                      : i % 4 === 2
                        ? "bg-[#58A6FF]/70"
                        : "bg-[#FF6B6B]/70"
                }`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${1 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        )}

        <div
          className={`relative z-10 transition-all duration-1000 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="w-20 h-20 bg-gradient-to-br from-[#58A6FF] to-[#1E3A8A] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#58A6FF]/30 animate-pulse">
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <p className="text-[#E6EDF3] mb-8 text-lg leading-relaxed">
            🎉 Thank you for joining us! Your preference for{" "}
            <span className="font-bold text-white bg-gradient-to-r from-[#1E3A8A] to-[#BE185D] px-2 py-1 rounded">
              {pollLabels[pollAnswer]}
            </span>{" "}
            has been recorded.
          </p>

          {total > 0 && (
            <div className="bg-[#21262D] backdrop-blur-sm rounded-2xl p-6 mb-8 border border-[#30363D]">
              <h3 className="text-xl font-bold text-[#E6EDF3] mb-6">Community Learning Preferences</h3>

              <div className="flex items-center justify-center space-x-12">
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <SVGDonut data={pollData} labels={pollLabels} />
                </div>

                <div className="space-y-3 text-left">
                  {Object.entries(pollData).map(([key, count]) => (
                    <div key={key} className="flex items-center space-x-3 group">
                      <div
                        className={`w-4 h-4 rounded-full transition-all duration-300 group-hover:scale-110 ${
                          key === "live" ? "bg-[#3B82F6]" : key === "self-paced" ? "bg-[#10B981]" : "bg-[#EC4899]"
                        }`}
                      />
                      <span className="text-sm text-[#E6EDF3] font-medium">
                        {pollLabels[key as keyof typeof pollLabels]}: {count} ({Math.round((count / total) * 100)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onStartOver}
              className="px-8 py-4 bg-gradient-to-r from-[#58A6FF] to-[#FF6B6B] text-white rounded-xl hover:opacity-90 transition-all duration-300 font-bold shadow-lg shadow-[#58A6FF]/30 hover:shadow-xl hover:shadow-[#58A6FF]/40 transform hover:scale-105"
            >
              Register Another Student
            </button>

            <button
              onClick={() => (window.location.href = "/")}
              className="px-8 py-4 text-[#E6EDF3] border-2 border-[#30363D] rounded-xl hover:bg-[#21262D] transition-all duration-300 font-medium hover:border-[#58A6FF]"
            >
              Return to Home
            </button>
          </div>

          <div className="mt-8 p-4 bg-[#58A6FF]/10 rounded-xl border border-[#58A6FF]/20">
            <p className="text-[#58A6FF] text-sm">
              ✨ Your registration has been successfully submitted. We'll be in touch soon with next steps!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
