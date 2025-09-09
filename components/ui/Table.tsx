"use client"

/**
 * Data Table Component
 * Responsive table with sorting, selection, and actions
 */

import type { Registration } from "../../utils/storage"

interface TableProps {
  registrations: Registration[]
  selectedIds: Set<string>
  onSelectionChange: (selectedIds: Set<string>) => void
  sortConfig: { field: keyof Registration | "none"; direction: "asc" | "desc" }
  onSortChange: (config: { field: keyof Registration | "none"; direction: "asc" | "desc" }) => void
  onView: (registration: Registration) => void
  onEdit: (registration: Registration) => void
  onDelete: (id: string) => void
}

export default function Table({
  registrations,
  selectedIds,
  onSelectionChange,
  sortConfig,
  onSortChange,
  onView,
  onEdit,
  onDelete,
}: TableProps) {
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange(new Set(registrations.map((r) => r.id)))
    } else {
      onSelectionChange(new Set())
    }
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    onSelectionChange(newSelected)
  }

  const handleSort = (field: keyof Registration) => {
    if (sortConfig.field === field) {
      onSortChange({
        field,
        direction: sortConfig.direction === "asc" ? "desc" : "asc",
      })
    } else {
      onSortChange({ field, direction: "asc" })
    }
  }

  const SortIcon = ({ field }: { field: keyof Registration }) => {
    if (sortConfig.field !== field) {
      return (
        <svg className="w-4 h-4" style={{ color: "#8B949E" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
      )
    }

    return sortConfig.direction === "asc" ? (
      <svg className="w-4 h-4" style={{ color: "#58A6FF" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg className="w-4 h-4" style={{ color: "#58A6FF" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    )
  }

  const allSelected = registrations.length > 0 && selectedIds.size === registrations.length
  const someSelected = selectedIds.size > 0 && selectedIds.size < registrations.length

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead style={{ backgroundColor: "#161B22", borderBottom: "1px solid #30363D" }}>
          <tr>
            <th className="px-4 py-3 text-left">
              <input
                type="checkbox"
                checked={allSelected}
                ref={(input) => {
                  if (input) input.indeterminate = someSelected
                }}
                onChange={(e) => handleSelectAll(e.target.checked)}
                className="rounded"
                style={{
                  borderColor: "#30363D",
                  accentColor: "#58A6FF",
                  backgroundColor: "#161B22",
                }}
              />
            </th>
            <th className="px-4 py-3 text-left">
              <button
                onClick={() => handleSort("fullName")}
                className="flex items-center space-x-1 text-sm font-medium transition-all duration-200"
                style={{
                  color: "#C9D1D9",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#C9D1D9")}
              >
                <span>Name</span>
                <SortIcon field="fullName" />
              </button>
            </th>
            <th className="px-4 py-3 text-left">
              <button
                onClick={() => handleSort("email")}
                className="flex items-center space-x-1 text-sm font-medium transition-all duration-200"
                style={{
                  color: "#C9D1D9",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#C9D1D9")}
              >
                <span>Email</span>
                <SortIcon field="email" />
              </button>
            </th>
            <th className="px-4 py-3 text-left hidden md:table-cell">
              <span className="text-sm font-medium" style={{ color: "#C9D1D9" }}>
                Institution
              </span>
            </th>
            <th className="px-4 py-3 text-left">
              <button
                onClick={() => handleSort("course")}
                className="flex items-center space-x-1 text-sm font-medium transition-all duration-200"
                style={{
                  color: "#C9D1D9",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#C9D1D9")}
              >
                <span>Course</span>
                <SortIcon field="course" />
              </button>
            </th>
            <th className="px-4 py-3 text-left hidden lg:table-cell">
              <button
                onClick={() => handleSort("preferredStartDate")}
                className="flex items-center space-x-1 text-sm font-medium transition-all duration-200"
                style={{
                  color: "#C9D1D9",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#C9D1D9")}
              >
                <span>Start Date</span>
                <SortIcon field="preferredStartDate" />
              </button>
            </th>
            <th className="px-4 py-3 text-left hidden sm:table-cell">
              <span className="text-sm font-medium" style={{ color: "#C9D1D9" }}>
                Preference
              </span>
            </th>
            <th className="px-4 py-3 text-left hidden xl:table-cell">
              <button
                onClick={() => handleSort("createdAt")}
                className="flex items-center space-x-1 text-sm font-medium transition-all duration-200"
                style={{
                  color: "#C9D1D9",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#C9D1D9")}
              >
                <span>Registered</span>
                <SortIcon field="createdAt" />
              </button>
            </th>
            <th className="px-4 py-3 text-left">
              <span className="text-sm font-medium" style={{ color: "#C9D1D9" }}>
                Actions
              </span>
            </th>
          </tr>
        </thead>
        <tbody style={{ backgroundColor: "#0D1117" }}>
          {registrations.map((registration) => (
            <tr
              key={registration.id}
              className="transition-all duration-200"
              style={{ borderBottom: "1px solid #30363D" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#161B22")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <td className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedIds.has(registration.id)}
                  onChange={(e) => handleSelectOne(registration.id, e.target.checked)}
                  className="rounded"
                  style={{
                    borderColor: "#30363D",
                    accentColor: "#58A6FF",
                    backgroundColor: "#161B22",
                  }}
                />
              </td>
              <td className="px-4 py-3">
                <div className="font-medium" style={{ color: "#C9D1D9" }}>
                  {registration.fullName}
                </div>
              </td>
              <td className="px-4 py-3">
                <div style={{ color: "#C9D1D9" }}>{registration.email}</div>
              </td>
              <td className="px-4 py-3 hidden md:table-cell">
                <div style={{ color: "#8B949E" }}>{registration.institution || "—"}</div>
              </td>
              <td className="px-4 py-3">
                <div className="text-sm" style={{ color: "#C9D1D9" }}>
                  {registration.course}
                </div>
              </td>
              <td className="px-4 py-3 hidden lg:table-cell">
                <div className="text-sm" style={{ color: "#8B949E" }}>
                  {new Date(registration.preferredStartDate).toLocaleDateString()}
                </div>
              </td>
              <td className="px-4 py-3 hidden sm:table-cell">
                <span
                  className="inline-flex px-2 py-1 text-xs font-medium rounded-full"
                  style={{
                    backgroundColor:
                      registration.pollAnswer === "live"
                        ? "#1E3A8A" // Darker blue background
                        : registration.pollAnswer === "self-paced"
                          ? "#065F46" // Darker green background
                          : "#BE185D", // Darker pink background
                    color:
                      registration.pollAnswer === "live"
                        ? "#DBEAFE" // Light blue text for better contrast
                        : registration.pollAnswer === "self-paced"
                          ? "#D1FAE5" // Light green text for better contrast
                          : "#FCE7F3", // Light pink text for better contrast
                    border: `1px solid ${
                      registration.pollAnswer === "live"
                        ? "#3B82F6" // Blue border
                        : registration.pollAnswer === "self-paced"
                          ? "#10B981" // Green border
                          : "#EC4899" // Pink border
                    }`,
                  }}
                >
                  {registration.pollAnswer === "live"
                    ? "Live"
                    : registration.pollAnswer === "self-paced"
                      ? "Self-paced"
                      : "Weekend"}
                </span>
              </td>
              <td className="px-4 py-3 hidden xl:table-cell">
                <div className="text-sm" style={{ color: "#8B949E" }}>
                  {new Date(registration.createdAt).toLocaleDateString()}
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onView(registration)}
                    className="transition-all duration-200 p-1 rounded hover:bg-[#161B22]"
                    style={{ color: "#E6EDF3" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#E6EDF3")}
                    title="View details"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => onEdit(registration)}
                    className="transition-all duration-200 p-1 rounded hover:bg-[#161B22]"
                    style={{ color: "#E6EDF3" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#58A6FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#E6EDF3")}
                    title="Edit registration"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete registration for ${registration.fullName}?`)) {
                        onDelete(registration.id)
                      }
                    }}
                    className="transition-all duration-200 p-1 rounded hover:bg-[#161B22]"
                    style={{ color: "#F85149" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF6B6B")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#F85149")}
                    title="Delete registration"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
