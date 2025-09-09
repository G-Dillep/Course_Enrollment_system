"use client"

/**
 * Search Input Component
 * Debounced search input with clear functionality
 */

import { useState, useEffect } from "react"

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  debounceMs?: number
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  debounceMs = 300,
}: SearchInputProps) {
  const [localValue, setLocalValue] = useState(value)

  useEffect(() => {
    setLocalValue(value)
  }, [value])

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(localValue)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [localValue, onChange, debounceMs])

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          bottom: "0",
          paddingLeft: "12px",
          display: "flex",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <svg
          style={{ width: "16px", height: "16px", color: "#8B949E" }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          paddingLeft: "40px",
          paddingRight: "40px",
          paddingTop: "8px",
          paddingBottom: "8px",
          border: "1px solid #30363D",
          borderRadius: "6px",
          backgroundColor: "#0D1117",
          color: "#C9D1D9",
          fontSize: "14px",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "#58A6FF"
          e.currentTarget.style.boxShadow = "0 0 0 2px rgba(88, 166, 255, 0.1)"
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "#30363D"
          e.currentTarget.style.boxShadow = "none"
        }}
      />
      {localValue && (
        <button
          onClick={() => {
            setLocalValue("")
            onChange("")
          }}
          style={{
            position: "absolute",
            top: "0",
            right: "0",
            bottom: "0",
            paddingRight: "12px",
            display: "flex",
            alignItems: "center",
            color: "#8B949E",
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#C9D1D9"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#8B949E"
          }}
        >
          <svg style={{ width: "16px", height: "16px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
