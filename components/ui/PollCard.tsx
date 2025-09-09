"use client"

import type React from "react"

/**
 * Poll Card Component - Modern Interactive Design
 * Advanced poll card with glass morphism, animations, and professional styling
 */

import { useState } from "react"

interface PollCardProps {
  value: "live" | "self-paced" | "weekend"
  title: string
  description: string
  icon: React.ReactNode
  selected: boolean
  onChange: (value: "live" | "self-paced" | "weekend") => void
}

export default function PollCard({ value, title, description, icon, selected, onChange }: PollCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    onChange(value)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onChange(value)
    }
  }

  const getCardStyles = () => {
    if (selected) {
      return "bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-400/50 backdrop-blur-sm shadow-xl shadow-purple-500/20"
    }
    if (isHovered) {
      return "bg-gradient-to-br from-gray-800/80 to-gray-700/80 border-purple-400/30 backdrop-blur-sm shadow-lg shadow-purple-500/10"
    }
    return "bg-gradient-to-br from-gray-800/60 to-gray-700/60 border-gray-600/30 backdrop-blur-sm hover:shadow-lg hover:shadow-purple-500/10"
  }

  return (
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative p-6 border-2 rounded-2xl cursor-pointer transition-all duration-300 ease-out transform hover:scale-[1.02] ${
        selected ? "scale-[1.03]" : ""
      } ${getCardStyles()}`}
    >
      {selected && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 animate-pulse" />
      )}

      <div className="relative z-10 flex items-start space-x-5">
        <div
          className={`flex-shrink-0 p-3 rounded-xl transition-all duration-300 ${
            selected
              ? "bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30"
              : "bg-gradient-to-br from-gray-700 to-gray-600 text-purple-400 hover:from-purple-500/20 hover:to-blue-500/20"
          }`}
        >
          {icon}
        </div>

        <div className="flex-1">
          <h3
            className={`font-bold text-xl transition-all duration-300 ${
              selected ? "bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent" : "text-white"
            }`}
          >
            {title}
          </h3>
          <p className="text-gray-300 mt-2 text-sm leading-relaxed">{description}</p>
        </div>

        <div className="flex-shrink-0 relative">
          <div
            className={`w-6 h-6 rounded-full border-2 transition-all duration-300 ${
              selected
                ? "border-purple-400 bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/30"
                : "border-gray-500 bg-gray-800/50"
            }`}
          >
            {selected && <div className="absolute inset-1 rounded-full bg-white animate-pulse" />}
          </div>

          {selected && (
            <div className="absolute -top-1 -right-1 bg-gradient-to-br from-green-400 to-emerald-500 text-white rounded-full p-1 shadow-lg animate-bounce">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="mt-5 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl border border-purple-400/20 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse" />
            <p className="text-sm text-gray-200 font-medium">
              Excellent choice!{" "}
              {value === "live"
                ? "Real-time interaction with expert instructors and immediate feedback."
                : value === "self-paced"
                  ? "Learn at your own pace with comprehensive video content and resources."
                  : "Intensive weekend sessions designed for maximum learning efficiency."}
            </p>
          </div>
        </div>
      )}

      {isHovered && !selected && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/5 to-blue-500/5 pointer-events-none" />
      )}
    </div>
  )
}
