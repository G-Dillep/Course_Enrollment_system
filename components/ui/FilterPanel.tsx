"use client"

/**
 * Filter Panel Component
 * Collapsible filter controls for the admin dashboard
 */

import { useState } from "react"

interface Filters {
  course: string
  pollAnswer: string
  startDateFrom: string
  startDateTo: string
}

interface FilterPanelProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
  courseOptions: string[]
  onClear: () => void
}

export default function FilterPanel({ filters, onFiltersChange, courseOptions, onClear }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const hasActiveFilters = Object.values(filters).some((value) => value !== "")

  const updateFilter = (key: keyof Filters, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <div style={{ border: "1px solid #30363D", borderRadius: "12px", backgroundColor: "#161B22" }}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: "100%",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "left",
          backgroundColor: "transparent",
          border: "none",
          borderRadius: "12px 12px 0 0",
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#21262D"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <svg
            style={{ width: "18px", height: "18px", color: "#58A6FF" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z"
            />
          </svg>
          <span style={{ fontSize: "16px", fontWeight: "600", color: "#E6EDF3" }}>Filters</span>
          {hasActiveFilters && (
            <span
              style={{
                padding: "4px 10px",
                fontSize: "12px",
                backgroundColor: "#238636",
                color: "#FFFFFF",
                borderRadius: "16px",
                fontWeight: "600",
                boxShadow: "0 2px 4px rgba(35, 134, 54, 0.3)",
              }}
            >
              {Object.values(filters).filter((v) => v !== "").length}
            </span>
          )}
        </div>
        <svg
          style={{
            width: "18px",
            height: "18px",
            color: "#7D8590",
            transition: "transform 0.2s ease",
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isExpanded && (
        <div
          style={{
            padding: "20px",
            borderTop: "1px solid #30363D",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              alignItems: "end",
              minHeight: "80px",
            }}
          >
            <div style={{ minWidth: "200px", flex: "1" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#E6EDF3",
                  marginBottom: "8px",
                  letterSpacing: "0.025em",
                }}
              >
                Course
              </label>
              <select
                value={filters.course}
                onChange={(e) => updateFilter("course", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #444C56",
                  borderRadius: "8px",
                  fontSize: "14px",
                  backgroundColor: "#21262D",
                  color: "#E6EDF3",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#58A6FF"
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(88, 166, 255, 0.15)"
                  e.currentTarget.style.backgroundColor = "#0D1117"
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#444C56"
                  e.currentTarget.style.boxShadow = "none"
                  e.currentTarget.style.backgroundColor = "#21262D"
                }}
              >
                <option value="" style={{ backgroundColor: "#21262D", color: "#E6EDF3" }}>
                  All courses
                </option>
                {courseOptions.map((course) => (
                  <option key={course} value={course} style={{ backgroundColor: "#21262D", color: "#E6EDF3" }}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ minWidth: "200px", flex: "1" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#E6EDF3",
                  marginBottom: "8px",
                  letterSpacing: "0.025em",
                }}
              >
                Learning Preference
              </label>
              <select
                value={filters.pollAnswer}
                onChange={(e) => updateFilter("pollAnswer", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #444C56",
                  borderRadius: "8px",
                  fontSize: "14px",
                  backgroundColor: "#21262D",
                  color: "#E6EDF3",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#58A6FF"
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(88, 166, 255, 0.15)"
                  e.currentTarget.style.backgroundColor = "#0D1117"
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#444C56"
                  e.currentTarget.style.boxShadow = "none"
                  e.currentTarget.style.backgroundColor = "#21262D"
                }}
              >
                <option value="" style={{ backgroundColor: "#21262D", color: "#E6EDF3" }}>
                  All preferences
                </option>
                <option value="live" style={{ backgroundColor: "#21262D", color: "#E6EDF3" }}>
                  Live Instructor
                </option>
                <option value="self-paced" style={{ backgroundColor: "#21262D", color: "#E6EDF3" }}>
                  Self-Paced Video
                </option>
                <option value="weekend" style={{ backgroundColor: "#21262D", color: "#E6EDF3" }}>
                  Weekend Intensive
                </option>
              </select>
            </div>

            <div style={{ minWidth: "160px", flex: "0.8" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#E6EDF3",
                  marginBottom: "8px",
                  letterSpacing: "0.025em",
                }}
              >
                Start Date From
              </label>
              <input
                type="date"
                value={filters.startDateFrom}
                onChange={(e) => updateFilter("startDateFrom", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #444C56",
                  borderRadius: "8px",
                  fontSize: "14px",
                  backgroundColor: "#21262D",
                  color: "#E6EDF3",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#58A6FF"
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(88, 166, 255, 0.15)"
                  e.currentTarget.style.backgroundColor = "#0D1117"
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#444C56"
                  e.currentTarget.style.boxShadow = "none"
                  e.currentTarget.style.backgroundColor = "#21262D"
                }}
              />
            </div>

            <div style={{ minWidth: "160px", flex: "0.8" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#E6EDF3",
                  marginBottom: "8px",
                  letterSpacing: "0.025em",
                }}
              >
                Start Date To
              </label>
              <input
                type="date"
                value={filters.startDateTo}
                onChange={(e) => updateFilter("startDateTo", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #444C56",
                  borderRadius: "8px",
                  fontSize: "14px",
                  backgroundColor: "#21262D",
                  color: "#E6EDF3",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#58A6FF"
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(88, 166, 255, 0.15)"
                  e.currentTarget.style.backgroundColor = "#0D1117"
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#444C56"
                  e.currentTarget.style.boxShadow = "none"
                  e.currentTarget.style.backgroundColor = "#21262D"
                }}
              />
            </div>

            {hasActiveFilters && (
              <div style={{ minWidth: "120px", display: "flex", alignItems: "end", paddingBottom: "2px" }}>
                <button
                  onClick={onClear}
                  style={{
                    padding: "12px 20px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#F85149",
                    backgroundColor: "rgba(248, 81, 73, 0.1)",
                    border: "1px solid rgba(248, 81, 73, 0.3)",
                    cursor: "pointer",
                    borderRadius: "8px",
                    transition: "all 0.2s ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(248, 81, 73, 0.15)"
                    e.currentTarget.style.borderColor = "#F85149"
                    e.currentTarget.style.transform = "translateY(-1px)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(248, 81, 73, 0.1)"
                    e.currentTarget.style.borderColor = "rgba(248, 81, 73, 0.3)"
                    e.currentTarget.style.transform = "translateY(0)"
                  }}
                >
                  Clear All
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
