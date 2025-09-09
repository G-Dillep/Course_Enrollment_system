"use client"

/**
 * Date Input Component
 * Accessible date input with validation for future dates
 */

import { useState } from "react"

interface DateInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  required?: boolean
}

export default function DateInput({ label, value, onChange, error, required = false }: DateInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const id = `date-${label.toLowerCase().replace(/\s+/g, "-")}`
  const today = new Date().toISOString().split("T")[0]

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-[#E6EDF3]">
        {label}
        {required && <span className="ml-1 text-[#FF6B6B] font-bold">*</span>}
      </label>

      <div className="relative group">
        <input
          id={id}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          min={today}
          className="w-full px-4 py-4 pr-12 border-2 rounded-xl transition-all duration-300 text-base font-medium focus:outline-none"
          style={{
            backgroundColor: "#161B22",
            color: "#E6EDF3",
            borderColor: error ? "#F85149" : isFocused ? "#58A6FF" : "#30363D",
            boxShadow: error
              ? "0 0 20px rgba(248, 81, 73, 0.3)"
              : isFocused
                ? "0 0 20px rgba(88, 166, 255, 0.3)"
                : "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
          onMouseEnter={(e) => {
            if (!isFocused && !error) {
              e.currentTarget.style.borderColor = "#58A6FF80"
            }
          }}
          onMouseLeave={(e) => {
            if (!isFocused && !error) {
              e.currentTarget.style.borderColor = "#30363D"
            }
          }}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
        />

        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg
            className="w-5 h-5 transition-colors duration-300"
            style={{ color: isFocused ? "#58A6FF" : "#8B949E" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>

        {isFocused && (
          <div
            className="absolute inset-0 rounded-xl border-2 pointer-events-none animate-pulse"
            style={{
              borderColor: "rgba(88, 166, 255, 0.5)",
              boxShadow: "0 0 20px rgba(88, 166, 255, 0.2)",
            }}
          />
        )}
      </div>

      {error && (
        <div
          id={`${id}-error`}
          className="text-sm flex items-center gap-2 px-4 py-3 rounded-xl border backdrop-blur-sm"
          style={{
            color: "#F85149",
            backgroundColor: "rgba(248, 81, 73, 0.1)",
            borderColor: "rgba(248, 81, 73, 0.2)",
          }}
          role="alert"
          aria-live="polite"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </div>
      )}

      <div
        className="text-xs px-4 py-2 rounded-xl border backdrop-blur-sm flex items-center gap-2"
        style={{
          color: "#8B949E",
          backgroundColor: "rgba(139, 148, 158, 0.1)",
          borderColor: "rgba(48, 54, 61, 0.3)",
        }}
      >
        <svg className="w-3 h-3" style={{ color: "#58A6FF" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Please select today or a future date
      </div>
    </div>
  )
}
