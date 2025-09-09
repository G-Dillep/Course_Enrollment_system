"use client"

/**
 * Text Input Component
 * Accessible text input with validation and error handling
 */

import { useState } from "react"

interface TextInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: "text" | "email"
  placeholder?: string
  error?: string
  required?: boolean
  autoFocus?: boolean
  maxLength?: number
}

export default function TextInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  required = false,
  autoFocus = false,
  maxLength,
}: TextInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const id = `input-${label.toLowerCase().replace(/\s+/g, "-")}`

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-[#E6EDF3]">
        {label}
        {required && <span className="text-[#FF6B6B] ml-1 font-bold">*</span>}
      </label>

      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          maxLength={maxLength}
          autoFocus={autoFocus}
          className={`w-full px-4 py-4 bg-[#161B22] border-2 rounded-xl text-[#E6EDF3] placeholder-[#7D8590] transition-all duration-300 ${
            error
              ? "border-[#F85149] focus:border-[#F85149] shadow-[0_0_20px_rgba(248,81,73,0.3)]"
              : isFocused
                ? "border-[#58A6FF] shadow-[0_0_20px_rgba(88,166,255,0.3)]"
                : "border-[#30363D] hover:border-[#58A6FF]"
          } hover:shadow-md focus:shadow-lg backdrop-blur-sm focus:outline-none`}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
        />

        {maxLength && (
          <div className="absolute right-4 top-4 text-xs text-[#8B949E] bg-[#21262D] px-2 py-1 rounded-md border border-[#30363D]">
            {value.length}/{maxLength}
          </div>
        )}

        {isFocused && (
          <div className="absolute inset-0 rounded-xl border-2 border-[#58A6FF] pointer-events-none animate-pulse opacity-50" />
        )}
      </div>

      {error && (
        <div
          id={`${id}-error`}
          className="text-sm text-[#F85149] flex items-center gap-2 bg-[#F85149]/10 px-3 py-2 rounded-lg border border-[#F85149]/20"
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

      {placeholder && !error && (
        <div className="text-xs text-[#8B949E]">{type === "email" ? "We'll never share your email address" : ""}</div>
      )}
    </div>
  )
}
