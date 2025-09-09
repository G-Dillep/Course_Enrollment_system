"use client"

import type React from "react"

/**
 * Edit Registration Form Component
 * Allows editing of existing registration data with validation
 */

import { useState } from "react"
import type { Registration, FieldDefinition } from "../../utils/storage"
import { validateEmail, validateDate, validateRequired } from "../../utils/validation"

interface EditRegistrationFormProps {
  registration: Registration
  fieldDefinitions: FieldDefinition[]
  onSave: (registration: Registration) => void
  onCancel: () => void
}

export default function EditRegistrationForm({
  registration,
  fieldDefinitions,
  onSave,
  onCancel,
}: EditRegistrationFormProps) {
  const [formData, setFormData] = useState(registration)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const courseOptions = fieldDefinitions.find((f) => f.key === "course")?.options || []
  const customFields = fieldDefinitions.filter(
    (f) => !["fullName", "email", "institution", "course", "preferredStartDate", "pollAnswer"].includes(f.key),
  )

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!validateRequired(formData.fullName)) {
      newErrors.fullName = "Full name is required"
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = "Valid email is required"
    }

    if (!validateRequired(formData.course)) {
      newErrors.course = "Course is required"
    }

    if (!validateDate(formData.preferredStartDate)) {
      newErrors.preferredStartDate = "Start date is required"
    }

    if (!formData.pollAnswer) {
      newErrors.pollAnswer = "Learning preference is required"
    }

    customFields.forEach((field) => {
      if (field.required && !validateRequired(formData.customFields[field.key] || "")) {
        newErrors[field.key] = `${field.label} is required`
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSave(formData)
    }
  }

  const updateCustomField = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      customFields: {
        ...prev.customFields,
        [key]: value,
      },
    }))
  }

  return (
    <div className="bg-[#0D1117] p-6 rounded-xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] placeholder-[#7D8590] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                errors.fullName ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
              }`}
              placeholder="Enter full name"
            />
            {errors.fullName && (
              <p className="text-sm text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">
              Email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] placeholder-[#7D8590] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                errors.email ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
              }`}
              placeholder="Enter email address"
            />
            {errors.email && (
              <p className="text-sm text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Institution</label>
            <input
              type="text"
              value={formData.institution}
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
              className="w-full px-4 py-3 bg-[#21262D] border border-[#444C56] rounded-xl text-[#E6EDF3] placeholder-[#7D8590] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent hover:border-[#58A6FF]"
              placeholder="Enter institution name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">
              Course <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.course}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                errors.course ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
              }`}
            >
              <option value="" className="bg-[#21262D] text-[#7D8590]">
                Select a course
              </option>
              {courseOptions.map((course) => (
                <option key={course} value={course} className="bg-[#21262D] text-[#E6EDF3]">
                  {course}
                </option>
              ))}
            </select>
            {errors.course && (
              <p className="text-sm text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.course}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">
              Preferred Start Date <span className="text-red-400">*</span>
            </label>
            <input
              type="date"
              value={formData.preferredStartDate}
              onChange={(e) => setFormData({ ...formData, preferredStartDate: e.target.value })}
              className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                errors.preferredStartDate
                  ? "border-red-400 focus:ring-red-400"
                  : "border-[#444C56] hover:border-[#58A6FF]"
              }`}
            />
            {errors.preferredStartDate && (
              <p className="text-sm text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.preferredStartDate}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">
              Learning Preference <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.pollAnswer}
              onChange={(e) => setFormData({ ...formData, pollAnswer: e.target.value as any })}
              className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                errors.pollAnswer ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
              }`}
            >
              <option value="" className="bg-[#21262D] text-[#7D8590]">
                Select preference
              </option>
              <option value="live" className="bg-[#21262D] text-[#E6EDF3]">
                Live Instructor
              </option>
              <option value="self-paced" className="bg-[#21262D] text-[#E6EDF3]">
                Self-Paced Video
              </option>
              <option value="weekend" className="bg-[#21262D] text-[#E6EDF3]">
                Weekend Intensive
              </option>
            </select>
            {errors.pollAnswer && (
              <p className="text-sm text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.pollAnswer}
              </p>
            )}
          </div>

          {customFields.map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">
                {field.label}
                {field.required && <span className="text-red-400">*</span>}
              </label>
              {field.type === "select" ? (
                <select
                  value={formData.customFields[field.key] || ""}
                  onChange={(e) => updateCustomField(field.key, e.target.value)}
                  className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                    errors[field.key] ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
                  }`}
                >
                  <option value="" className="bg-[#21262D] text-[#7D8590]">
                    Select an option
                  </option>
                  {field.options?.map((option) => (
                    <option key={option} value={option} className="bg-[#21262D] text-[#E6EDF3]">
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.type === "date" ? (
                <input
                  type="date"
                  value={formData.customFields[field.key] || ""}
                  onChange={(e) => updateCustomField(field.key, e.target.value)}
                  className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                    errors[field.key] ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
                  }`}
                />
              ) : (
                <input
                  type="text"
                  value={formData.customFields[field.key] || ""}
                  onChange={(e) => updateCustomField(field.key, e.target.value)}
                  className={`w-full px-4 py-3 bg-[#21262D] border rounded-xl text-[#E6EDF3] placeholder-[#7D8590] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#58A6FF] focus:border-transparent ${
                    errors[field.key] ? "border-red-400 focus:ring-red-400" : "border-[#444C56] hover:border-[#58A6FF]"
                  }`}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              )}
              {errors[field.key] && (
                <p className="text-sm text-red-400 mt-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors[field.key]}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t border-[#30363D]">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-[#E6EDF3] bg-[#21262D] border border-[#444C56] rounded-xl hover:bg-[#30363D] hover:border-[#58A6FF] transition-all duration-200 font-semibold flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-xl hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-200 font-semibold flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}
