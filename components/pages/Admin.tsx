"use client"

import type React from "react"
import AnalyticsView from "../ui/AnalyticsView"
import EditRegistrationForm from "./EditRegistrationForm"
import RegistrationDetailView from "../ui/RegistrationDetailView"

import { useState, useEffect, useMemo } from "react"
import {
  getRegistrations,
  saveRegistrations,
  exportData,
  importData,
  getFieldDefinitions,
  saveFieldDefinitions,
} from "../../utils/storage"
import type { Registration, FieldDefinition } from "../../utils/storage"
import Table from "../ui/Table"
import Modal from "../ui/Modal"
import Toast from "../ui/Toast"
import SearchInput from "../ui/SearchInput"
import FilterPanel from "../ui/FilterPanel"
import FieldEditor from "../ui/FieldEditor"

/**
 * Admin Dashboard Component
 * Manages registrations with CRUD operations, search, filter, sort, and bulk actions
 * Now includes dynamic field management and analytics view
 */

interface Filters {
  course: string
  pollAnswer: string
  startDateFrom: string
  startDateTo: string
}

interface SortConfig {
  field: keyof Registration | "none"
  direction: "asc" | "desc"
}

export default function Admin() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<Filters>({
    course: "",
    pollAnswer: "",
    startDateFrom: "",
    startDateTo: "",
  })
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: "createdAt", direction: "desc" })
  const [viewingRegistration, setViewingRegistration] = useState<Registration | null>(null)
  const [editingRegistration, setEditingRegistration] = useState<Registration | null>(null)
  const [showFieldEditor, setShowFieldEditor] = useState(false)
  const [fieldDefinitionsState, setFieldDefinitionsState] = useState<FieldDefinition[]>([])
  const [toast, setToast] = useState<{
    message: string
    type: "success" | "error" | "info"
    action?: () => void
  } | null>(null)
  const [isImporting, setIsImporting] = useState(false)
  const [currentView, setCurrentView] = useState<"registrations" | "analytics">("registrations")

  const fieldDefinitions = getFieldDefinitions()
  const courseOptions = fieldDefinitions.find((f) => f.key === "course")?.options || []

  // Load registrations and field definitions on mount
  useEffect(() => {
    setRegistrations(getRegistrations())
    setFieldDefinitionsState(getFieldDefinitions())
  }, [])

  // Filtered and sorted registrations
  const filteredRegistrations = useMemo(() => {
    const filtered = registrations.filter((reg) => {
      // Search filter
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch =
        !searchQuery ||
        reg.fullName.toLowerCase().includes(searchLower) ||
        reg.email.toLowerCase().includes(searchLower) ||
        reg.institution.toLowerCase().includes(searchLower)

      // Course filter
      const matchesCourse = !filters.course || reg.course === filters.course

      // Poll answer filter
      const matchesPoll = !filters.pollAnswer || reg.pollAnswer === filters.pollAnswer

      // Date range filter
      const regDate = new Date(reg.preferredStartDate)
      const matchesDateFrom = !filters.startDateFrom || regDate >= new Date(filters.startDateFrom)
      const matchesDateTo = !filters.startDateTo || regDate <= new Date(filters.startDateTo)

      return matchesSearch && matchesCourse && matchesPoll && matchesDateFrom && matchesDateTo
    })

    // Sort
    if (sortConfig.field !== "none") {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.field]
        const bValue = b[sortConfig.field]

        if (sortConfig.field === "createdAt" || sortConfig.field === "preferredStartDate") {
          const aDate = new Date(aValue as string)
          const bDate = new Date(bValue as string)
          return sortConfig.direction === "asc" ? aDate.getTime() - bDate.getTime() : bDate.getTime() - aDate.getTime()
        }

        const aStr = String(aValue).toLowerCase()
        const bStr = String(bValue).toLowerCase()
        return sortConfig.direction === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr)
      })
    }

    return filtered
  }, [registrations, searchQuery, filters, sortConfig])

  const handleDelete = (id: string) => {
    const registration = registrations.find((r) => r.id === id)
    if (!registration) return

    const updatedRegistrations = registrations.filter((r) => r.id !== id)
    setRegistrations(updatedRegistrations)
    saveRegistrations(updatedRegistrations)

    // Show undo toast
    setToast({
      message: `Deleted ${registration.fullName}`,
      type: "info",
      action: () => {
        const restoredRegistrations = [...updatedRegistrations, registration]
        setRegistrations(restoredRegistrations)
        saveRegistrations(restoredRegistrations)
        setToast({ message: "Registration restored", type: "success" })
      },
    })
  }

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return

    const deletedRegistrations = registrations.filter((r) => selectedIds.has(r.id))
    const updatedRegistrations = registrations.filter((r) => !selectedIds.has(r.id))

    setRegistrations(updatedRegistrations)
    saveRegistrations(updatedRegistrations)
    setSelectedIds(new Set())

    setToast({
      message: `Deleted ${selectedIds.size} registration(s)`,
      type: "info",
      action: () => {
        const restoredRegistrations = [...updatedRegistrations, ...deletedRegistrations]
        setRegistrations(restoredRegistrations)
        saveRegistrations(restoredRegistrations)
        setSelectedIds(new Set())
        setToast({ message: "Registrations restored", type: "success" })
      },
    })
  }

  const handleBulkExport = () => {
    if (selectedIds.size === 0) {
      exportData(filteredRegistrations)
    } else {
      const selectedRegistrations = registrations.filter((r) => selectedIds.has(r.id))
      exportData(selectedRegistrations)
    }
    setToast({ message: "Export completed", type: "success" })
  }

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    try {
      const importedData = await importData(file)

      // Generate new IDs to prevent conflicts
      const newRegistrations = importedData.map((reg) => ({
        ...reg,
        id: `imported_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      }))

      const updatedRegistrations = [...registrations, ...newRegistrations]
      setRegistrations(updatedRegistrations)
      saveRegistrations(updatedRegistrations)

      setToast({ message: `Imported ${newRegistrations.length} registration(s)`, type: "success" })
    } catch (error) {
      setToast({ message: "Import failed. Please check file format.", type: "error" })
    } finally {
      setIsImporting(false)
      // Reset file input
      event.target.value = ""
    }
  }

  const handleEdit = (registration: Registration) => {
    setEditingRegistration({ ...registration })
  }

  const handleSaveEdit = (updatedRegistration: Registration) => {
    const updatedRegistrations = registrations.map((r) => (r.id === updatedRegistration.id ? updatedRegistration : r))
    setRegistrations(updatedRegistrations)
    saveRegistrations(updatedRegistrations)
    setEditingRegistration(null)
    setToast({ message: "Registration updated", type: "success" })
  }

  const handleFieldsUpdate = (updatedFields: FieldDefinition[]) => {
    setFieldDefinitionsState(updatedFields)
    saveFieldDefinitions(updatedFields)
    setToast({ message: "Field definitions updated", type: "success" })
  }

  const clearFilters = () => {
    setFilters({
      course: "",
      pollAnswer: "",
      startDateFrom: "",
      startDateTo: "",
    })
    setSearchQuery("")
  }

  return (
    <div className="min-h-screen bg-[#0D1117] pt-20">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="bg-[#161B22]/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-[#30363D]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-[#C9D1D9]">Admin Dashboard</h1>
              <p className="text-[#8B949E] text-lg">
                Manage course registrations • {filteredRegistrations.length} of {registrations.length} shown
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {/* View Toggle Buttons */}
              <div className="flex bg-[#161B22]/80 backdrop-blur-sm rounded-xl p-1.5 shadow-lg border border-[#30363D]">
                <button
                  onClick={() => setCurrentView("registrations")}
                  className={`px-6 py-3 text-sm rounded-lg transition-all duration-300 font-semibold flex items-center gap-2 ${
                    currentView === "registrations"
                      ? "bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white shadow-lg shadow-[#58A6FF]/25"
                      : "text-[#C9D1D9] hover:text-[#58A6FF] hover:bg-[#161B22]/50"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Registrations
                </button>
                <button
                  onClick={() => setCurrentView("analytics")}
                  className={`px-6 py-3 text-sm rounded-lg transition-all duration-300 font-semibold flex items-center gap-2 ${
                    currentView === "analytics"
                      ? "bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white shadow-lg shadow-[#58A6FF]/25"
                      : "text-[#C9D1D9] hover:text-[#58A6FF] hover:bg-[#161B22]/50"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  Analytics
                </button>
              </div>

              <button
                onClick={() => setShowFieldEditor(true)}
                className="px-6 py-3 bg-[#161B22]/80 text-[#C9D1D9] border border-[#30363D] rounded-xl hover:bg-[#161B22] hover:border-[#58A6FF] transition-all duration-300 font-semibold shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c-.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Manage Fields
              </button>

              <button
                onClick={() => exportData()}
                className="px-6 py-3 bg-[#161B22]/80 text-[#C9D1D9] border border-[#30363D] rounded-xl hover:bg-[#161B22] hover:border-[#58A6FF] transition-all duration-300 font-semibold shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Export All
              </button>

              <label className="px-6 py-3 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-xl hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-300 cursor-pointer font-semibold shadow-lg flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                {isImporting ? "Importing..." : "Import"}
                <input type="file" accept=".json" onChange={handleImport} disabled={isImporting} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        {/* Conditional Rendering based on current view */}
        {currentView === "analytics" ? (
          <AnalyticsView registrations={registrations} onViewRegistration={setViewingRegistration} />
        ) : (
          <>
            {/* Search and Filters */}
            <div className="bg-[#161B22]/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-[#30363D] space-y-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <SearchInput
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search by name, email, or institution..."
                  />
                </div>

                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  courseOptions={courseOptions}
                  onClear={clearFilters}
                />
              </div>

              {/* Bulk Actions */}
              {selectedIds.size > 0 && (
                <div className="flex items-center justify-between p-4 bg-[#58A6FF]/10 border border-[#58A6FF]/30 rounded-xl backdrop-blur-sm">
                  <span className="text-sm text-[#58A6FF] font-semibold flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {selectedIds.size} registration(s) selected
                  </span>
                  <div className="flex gap-3">
                    <button
                      onClick={handleBulkExport}
                      className="px-4 py-2 text-sm bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-lg hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-300 font-semibold"
                    >
                      Export Selected
                    </button>
                    <button
                      onClick={handleBulkDelete}
                      className="px-4 py-2 text-sm bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 font-semibold"
                    >
                      Delete Selected
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Table */}
            <div className="bg-[#161B22]/90 backdrop-blur-sm rounded-2xl shadow-xl border border-[#30363D] overflow-hidden">
              {filteredRegistrations.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-20 h-20 bg-[#58A6FF]/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <svg className="w-10 h-10 text-[#58A6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-[#C9D1D9] mb-3">
                    {registrations.length === 0 ? "No registrations yet" : "No matching registrations"}
                  </h3>
                  <p className="text-[#8B949E] mb-6 text-lg">
                    {registrations.length === 0
                      ? "Registrations will appear here once students start signing up."
                      : "Try adjusting your search or filters to find what you're looking for."}
                  </p>
                  {registrations.length === 0 && (
                    <button
                      onClick={() => {
                        // Load sample data
                        const sampleData = [
                          {
                            id: "sample_1",
                            fullName: "Sample Student",
                            email: "sample@example.com",
                            institution: "Demo University",
                            course: courseOptions[0] || "Sample Course",
                            preferredStartDate: "2024-03-01",
                            pollAnswer: "live" as const,
                            createdAt: new Date().toISOString(),
                            customFields: {},
                          },
                        ]
                        setRegistrations(sampleData)
                        saveRegistrations(sampleData)
                      }}
                      className="px-6 py-3 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-xl hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-300 font-semibold shadow-lg"
                    >
                      Add Sample Data
                    </button>
                  )}
                </div>
              ) : (
                <Table
                  registrations={filteredRegistrations}
                  selectedIds={selectedIds}
                  onSelectionChange={setSelectedIds}
                  sortConfig={sortConfig}
                  onSortChange={setSortConfig}
                  onView={setViewingRegistration}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              )}
            </div>
          </>
        )}

        {/* View Modal */}
        {viewingRegistration && (
          <Modal title="" onClose={() => setViewingRegistration(null)} size="lg">
            <RegistrationDetailView
              registration={viewingRegistration}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onClose={() => setViewingRegistration(null)}
            />
          </Modal>
        )}

        {/* Edit Modal */}
        {editingRegistration && (
          <Modal title="Edit Registration" onClose={() => setEditingRegistration(null)}>
            <EditRegistrationForm
              registration={editingRegistration}
              fieldDefinitions={fieldDefinitions}
              onSave={handleSaveEdit}
              onCancel={() => setEditingRegistration(null)}
            />
          </Modal>
        )}

        {showFieldEditor && (
          <Modal title="Manage Form Fields" onClose={() => setShowFieldEditor(false)} size="lg">
            <FieldEditor
              fieldDefinitions={fieldDefinitionsState}
              onUpdate={handleFieldsUpdate}
              onClose={() => setShowFieldEditor(false)}
            />
          </Modal>
        )}

        {/* Toast */}
        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} action={toast.action} />
        )}
      </div>
    </div>
  )
}
