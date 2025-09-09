"use client"

/**
 * Select Input Component
 * Accessible dropdown select with validation
 */

import { useState } from "react"

interface SelectInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  placeholder?: string
  error?: string
  required?: boolean
}

export default function SelectInput({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  error,
  required = false,
}: SelectInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const id = `select-${label.toLowerCase().replace(/\s+/g, "-")}`

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <label htmlFor={id} style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#E6EDF3" }}>
        {label}
        {required && <span style={{ color: "#FF6B6B", marginLeft: "4px", fontWeight: "bold" }}>*</span>}
      </label>

      <div style={{ position: "relative" }}>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: "100%",
            padding: "16px",
            backgroundColor: "#161B22",
            border: `2px solid ${error ? "#F85149" : isFocused ? "#58A6FF" : "#30363D"}`,
            borderRadius: "12px",
            color: "#C9D1D9",
            transition: "all 0.3s ease",
            appearance: "none",
            cursor: "pointer",
            fontSize: "14px",
            boxShadow: error
              ? "0 0 0 2px rgba(248, 81, 73, 0.1)"
              : isFocused
                ? "0 0 0 2px rgba(88, 166, 255, 0.1)"
                : "none",
          }}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          <option value="" style={{ color: "#8B949E", backgroundColor: "#161B22" }}>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} style={{ color: "#C9D1D9", backgroundColor: "#161B22" }}>
              {option}
            </option>
          ))}
        </select>

        <div
          style={{
            position: "absolute",
            top: "0",
            right: "0",
            bottom: "0",
            display: "flex",
            alignItems: "center",
            paddingRight: "16px",
            pointerEvents: "none",
          }}
        >
          <svg
            style={{ width: "20px", height: "20px", color: "#8B949E" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error && (
        <div
          id={`${id}-error`}
          style={{
            fontSize: "14px",
            color: "#F85149",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "rgba(248, 81, 73, 0.1)",
            padding: "8px 12px",
            borderRadius: "6px",
          }}
          role="alert"
          aria-live="polite"
        >
          <svg style={{ width: "16px", height: "16px", flexShrink: 0 }} fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </div>
      )}
    </div>
  )
}
