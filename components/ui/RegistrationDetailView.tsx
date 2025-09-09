"use client"

import type { Registration } from "../../utils/storage"
import { getFieldDefinitions } from "../../utils/storage"

interface RegistrationDetailViewProps {
  registration: Registration
  onEdit: (registration: Registration) => void
  onDelete: (id: string) => void
  onClose: () => void
}

export default function RegistrationDetailView({
  registration,
  onEdit,
  onDelete,
  onClose,
}: RegistrationDetailViewProps) {
  const fieldDefinitions = getFieldDefinitions()

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete the registration for ${registration.fullName}?`)) {
      onDelete(registration.id)
      onClose()
    }
  }

  const handleEdit = () => {
    onEdit(registration)
    onClose()
  }

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex items-center justify-between pb-4 border-b border-[#30363D]">
        <div>
          <h2 className="text-2xl font-bold text-[#E6EDF3] mb-1">Registration Details</h2>
          <p className="text-[#8B949E]">Complete information for this registration</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleEdit}
            className="px-4 py-2 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-lg hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-300 font-semibold flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            Update
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 font-semibold flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Delete
          </button>
        </div>
      </div>

      {/* Basic Information */}
      <div className="bg-[#161B22] rounded-xl p-6 border border-[#30363D]">
        <h3 className="text-lg font-semibold text-[#E6EDF3] mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#58A6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Full Name</label>
            <p className="text-[#E6EDF3] font-semibold text-lg">{registration.fullName}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Email Address</label>
            <p className="text-[#E6EDF3] break-all">{registration.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Institution</label>
            <p className="text-[#E6EDF3]">{registration.institution || "Not specified"}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Registration Date</label>
            <p className="text-[#E6EDF3]">{new Date(registration.createdAt).toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Course Information */}
      <div className="bg-[#161B22] rounded-xl p-6 border border-[#30363D]">
        <h3 className="text-lg font-semibold text-[#E6EDF3] mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          Course Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Selected Course</label>
            <p className="text-[#E6EDF3] font-semibold">{registration.course}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Preferred Start Date</label>
            <p className="text-[#E6EDF3]">{new Date(registration.preferredStartDate).toLocaleDateString()}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#8B949E] mb-2">Learning Preference</label>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex px-3 py-1 text-sm font-medium rounded-full"
                style={{
                  backgroundColor:
                    registration.pollAnswer === "live"
                      ? "#1E3A8A"
                      : registration.pollAnswer === "self-paced"
                        ? "#065F46"
                        : "#BE185D",
                  color:
                    registration.pollAnswer === "live"
                      ? "#DBEAFE"
                      : registration.pollAnswer === "self-paced"
                        ? "#D1FAE5"
                        : "#FCE7F3",
                  border: `1px solid ${
                    registration.pollAnswer === "live"
                      ? "#3B82F6"
                      : registration.pollAnswer === "self-paced"
                        ? "#10B981"
                        : "#EC4899"
                  }`,
                }}
              >
                {registration.pollAnswer === "live"
                  ? "Live Instructor"
                  : registration.pollAnswer === "self-paced"
                    ? "Self-Paced Video"
                    : "Weekend Intensive"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Fields */}
      {Object.keys(registration.customFields).length > 0 && (
        <div className="bg-[#161B22] rounded-xl p-6 border border-[#30363D]">
          <h3 className="text-lg font-semibold text-[#E6EDF3] mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-[#F778BA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Additional Information
          </h3>
          <div className="space-y-4">
            {Object.entries(registration.customFields).map(([key, value]) => {
              const fieldDef = fieldDefinitions.find((f) => f.key === key)
              const displayLabel = fieldDef?.label || key
              return (
                <div
                  key={key}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 border-b border-[#30363D] last:border-b-0"
                >
                  <span className="text-[#8B949E] font-medium mb-1 sm:mb-0">{displayLabel}:</span>
                  <span className="text-[#E6EDF3] font-semibold">{String(value)}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Registration Summary */}
      <div className="bg-gradient-to-r from-[#58A6FF]/10 to-[#F778BA]/10 rounded-xl p-6 border border-[#58A6FF]/20">
        <h3 className="text-lg font-semibold text-[#E6EDF3] mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#58A6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          Registration Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-[#8B949E] text-sm">Registration ID</p>
            <p className="text-[#E6EDF3] font-mono text-sm">{registration.id.slice(0, 8)}...</p>
          </div>
          <div>
            <p className="text-[#8B949E] text-sm">Days Since Registration</p>
            <p className="text-[#E6EDF3] font-semibold">
              {Math.floor((Date.now() - new Date(registration.createdAt).getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
          </div>
          <div>
            <p className="text-[#8B949E] text-sm">Status</p>
            <p className="text-[#10B981] font-semibold">Active</p>
          </div>
        </div>
      </div>
    </div>
  )
}
