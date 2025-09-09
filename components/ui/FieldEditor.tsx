"use client"

/**
 * Field Editor Component
 * Manages dynamic form field definitions with add, edit, delete functionality
 */

import { useState } from "react"
import type { FieldDefinition } from "../../utils/storage"

interface FieldEditorProps {
  fieldDefinitions: FieldDefinition[]
  onUpdate: (fields: FieldDefinition[]) => void
  onClose: () => void
}

interface NewFieldForm {
  key: string
  label: string
  type: "text" | "select" | "date"
  required: boolean
  options: string[]
}

export default function FieldEditor({ fieldDefinitions, onUpdate, onClose }: FieldEditorProps) {
  const [fields, setFields] = useState<FieldDefinition[]>(fieldDefinitions)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingField, setEditingField] = useState<FieldDefinition | null>(null)
  const [newField, setNewField] = useState<NewFieldForm>({
    key: "",
    label: "",
    type: "text",
    required: false,
    options: [],
  })
  const [newOption, setNewOption] = useState("")

  // Core fields that cannot be deleted
  const coreFields = ["fullName", "email", "institution", "course", "preferredStartDate", "pollAnswer"]
  const customFields = fields.filter((f) => !coreFields.includes(f.key))
  const editableFields = fields.filter((f) => !["fullName", "email", "pollAnswer"].includes(f.key))

  const handleAddField = () => {
    if (!newField.label.trim()) return

    const key =
      newField.key ||
      newField.label
        .toLowerCase()
        .replace(/\s+/g, "_")
        .replace(/[^a-z0-9_]/g, "")

    // Check for duplicate keys
    if (fields.some((f) => f.key === key)) {
      alert("A field with this name already exists")
      return
    }

    const fieldToAdd: FieldDefinition = {
      key,
      label: newField.label.trim(),
      type: newField.type,
      required: newField.required,
      ...(newField.type === "select" && { options: newField.options.filter((opt) => opt.trim()) }),
    }

    const updatedFields = [...fields, fieldToAdd]
    setFields(updatedFields)
    onUpdate(updatedFields)

    // Reset form
    setNewField({
      key: "",
      label: "",
      type: "text",
      required: false,
      options: [],
    })
    setShowAddForm(false)
  }

  const handleEditField = (field: FieldDefinition) => {
    setEditingField({ ...field })
  }

  const handleSaveEdit = () => {
    if (!editingField) return

    const updatedFields = fields.map((f) => (f.key === editingField.key ? editingField : f))
    setFields(updatedFields)
    onUpdate(updatedFields)
    setEditingField(null)
  }

  const handleDeleteField = (key: string) => {
    const field = fields.find((f) => f.key === key)
    if (!field) return

    const confirmMessage = `Delete field "${field.label}"?\n\nThis will remove the field from future forms, but existing registration data will be preserved as legacy data.`

    if (confirm(confirmMessage)) {
      const updatedFields = fields.filter((f) => f.key !== key)
      setFields(updatedFields)
      onUpdate(updatedFields)
    }
  }

  const addOption = () => {
    if (!newOption.trim()) return
    setNewField({
      ...newField,
      options: [...newField.options, newOption.trim()],
    })
    setNewOption("")
  }

  const removeOption = (index: number) => {
    setNewField({
      ...newField,
      options: newField.options.filter((_, i) => i !== index),
    })
  }

  const addEditingOption = (option: string) => {
    if (!editingField || !option.trim()) return
    setEditingField({
      ...editingField,
      options: [...(editingField.options || []), option.trim()],
    })
  }

  const removeEditingOption = (index: number) => {
    if (!editingField) return
    setEditingField({
      ...editingField,
      options: editingField.options?.filter((_, i) => i !== index) || [],
    })
  }

  return (
    <div className="space-y-8 p-8 bg-[#161B22]/90 backdrop-blur-sm rounded-2xl border border-[#30363D] shadow-xl">
      {/* Current Fields */}
      <div>
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#58A6FF]/20 to-[#F778BA]/20 flex items-center justify-center border border-[#58A6FF]/30 shadow-lg">
            <svg className="w-5 h-5 text-[#58A6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-[#C9D1D9]">Current Form Fields</h3>
        </div>

        <div className="grid gap-6 p-6 bg-[#0D1117]/80 backdrop-blur-sm rounded-2xl border border-[#30363D] shadow-lg">
          {fields.map((field) => (
            <div
              key={field.key}
              className={`group relative overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                coreFields.includes(field.key)
                  ? "bg-[#161B22]/90 border-[#444C56] shadow-lg"
                  : "bg-[#21262D]/90 border-[#30363D] hover:border-[#58A6FF]/50 backdrop-blur-md shadow-lg hover:shadow-[#58A6FF]/10"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#58A6FF]/5 via-[#F778BA]/5 to-[#58A6FF]/5 opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="relative flex items-center justify-between p-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="font-bold text-[#C9D1D9] text-lg tracking-wide">{field.label}</span>
                    {field.required && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#7F1D1D] text-[#FEF2F2] border border-[#DC2626] shadow-sm">
                        Required
                      </span>
                    )}
                    {coreFields.includes(field.key) && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#78350F] text-[#FEF3C7] border border-[#F59E0B] shadow-sm">
                        Core Field
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-[#8B949E]">
                    <span className="inline-flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#58A6FF] to-[#F778BA] shadow-sm" />
                      <span className="font-medium">Type: {field.type}</span>
                    </span>
                    {field.type === "select" && field.options && (
                      <span className="inline-flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 shadow-sm" />
                        <span className="font-medium">Options: {field.options.join(", ")}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {editableFields.includes(field) && (
                    <button
                      onClick={() => handleEditField(field)}
                      className="p-3 rounded-lg bg-[#58A6FF]/10 text-[#58A6FF] border border-[#58A6FF]/30 hover:bg-[#58A6FF]/20 hover:border-[#58A6FF]/50 transition-all duration-200 hover:scale-105 shadow-sm"
                      title="Edit field"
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
                  )}

                  {customFields.includes(field) && (
                    <button
                      onClick={() => handleDeleteField(field.key)}
                      className="p-3 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-200 shadow-sm"
                      title="Delete field"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Field */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F778BA]/20 to-[#58A6FF]/20 flex items-center justify-center border border-[#F778BA]/30 shadow-lg">
              <svg className="w-5 h-5 text-[#F778BA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#C9D1D9]">Add New Field</h3>
          </div>
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-xl hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-300 hover:scale-105 font-semibold shadow-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Add Field</span>
            </button>
          )}
        </div>

        {showAddForm && (
          <div className="bg-[#21262D]/90 backdrop-blur-sm border border-[#30363D] rounded-xl p-6 space-y-6 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#C9D1D9]">Field Label *</label>
                <input
                  type="text"
                  value={newField.label}
                  onChange={(e) => setNewField({ ...newField, label: e.target.value })}
                  placeholder="e.g., Phone Number"
                  className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9] placeholder:text-[#8B949E]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#C9D1D9]">Field Type</label>
                <select
                  value={newField.type}
                  onChange={(e) =>
                    setNewField({ ...newField, type: e.target.value as "text" | "select" | "date", options: [] })
                  }
                  className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9]"
                >
                  <option value="text">Text Input</option>
                  <option value="select">Select Dropdown</option>
                  <option value="date">Date Picker</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="required"
                checked={newField.required}
                onChange={(e) => setNewField({ ...newField, required: e.target.checked })}
                className="w-4 h-4 rounded border-[#30363D] text-[#58A6FF] focus:ring-[#58A6FF]/20 bg-[#0D1117]"
              />
              <label htmlFor="required" className="text-sm font-medium text-[#C9D1D9]">
                Make this field required
              </label>
            </div>

            {newField.type === "select" && (
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-[#C9D1D9]">Dropdown Options</label>
                <div className="space-y-3">
                  {newField.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => {
                          const updatedOptions = [...newField.options]
                          updatedOptions[index] = e.target.value
                          setNewField({ ...newField, options: updatedOptions })
                        }}
                        className="flex-1 px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9]"
                      />
                      <button
                        onClick={() => removeOption(index)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-all duration-200"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={newOption}
                      onChange={(e) => setNewOption(e.target.value)}
                      placeholder="Add new option"
                      className="flex-1 px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9] placeholder:text-[#8B949E]"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault()
                          addOption()
                        }
                      }}
                    />
                    <button
                      onClick={addOption}
                      className="px-4 py-2 bg-gradient-to-r from-[#F778BA] to-[#58A6FF] text-white rounded-lg hover:shadow-lg hover:shadow-[#F778BA]/25 transition-all duration-200 font-medium"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-4 border-t border-[#30363D]">
              <button
                onClick={() => {
                  setShowAddForm(false)
                  setNewField({
                    key: "",
                    label: "",
                    type: "text",
                    required: false,
                    options: [],
                  })
                }}
                className="px-6 py-2 text-[#C9D1D9] border border-[#30363D] rounded-lg hover:bg-[#21262D] transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddField}
                disabled={!newField.label.trim()}
                className="px-6 py-2 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-lg hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Add Field
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Field Modal Content */}
      {editingField && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#161B22]/95 backdrop-blur-md rounded-2xl p-8 w-full max-w-lg border border-[#30363D] shadow-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#58A6FF]/20 to-[#F778BA]/20 flex items-center justify-center border border-[#58A6FF]/30 shadow-lg">
                <svg className="w-5 h-5 text-[#58A6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#C9D1D9]">Edit Field</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#C9D1D9]">Field Label</label>
                <input
                  type="text"
                  value={editingField.label}
                  onChange={(e) => setEditingField({ ...editingField, label: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9]"
                />
              </div>

              {!coreFields.includes(editingField.key) && (
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="edit-required"
                    checked={editingField.required || false}
                    onChange={(e) => setEditingField({ ...editingField, required: e.target.checked })}
                    className="w-4 h-4 rounded border-[#30363D] text-[#58A6FF] focus:ring-[#58A6FF]/20 bg-[#0D1117]"
                  />
                  <label htmlFor="edit-required" className="text-sm font-medium text-[#C9D1D9]">
                    Make this field required
                  </label>
                </div>
              )}

              {editingField.type === "select" && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-[#C9D1D9]">Dropdown Options</label>
                  <div className="space-y-3">
                    {editingField.options?.map((option, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => {
                            const updatedOptions = [...(editingField.options || [])]
                            updatedOptions[index] = e.target.value
                            setEditingField({ ...editingField, options: updatedOptions })
                          }}
                          className="flex-1 px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9]"
                        />
                        <button
                          onClick={() => removeEditingOption(index)}
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-all duration-200"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    ))}
                    <div className="flex items-center space-x-3">
                      <input
                        type="text"
                        placeholder="Add new option"
                        className="flex-1 px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg focus:ring-2 focus:ring-[#58A6FF]/20 focus:border-[#58A6FF] transition-all duration-200 text-[#C9D1D9] placeholder:text-[#8B949E]"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault()
                            addEditingOption(e.currentTarget.value)
                            e.currentTarget.value = ""
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const input = e.currentTarget.previousElementSibling as HTMLInputElement
                          addEditingOption(input.value)
                          input.value = ""
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-[#F778BA] to-[#58A6FF] text-white rounded-lg hover:shadow-lg hover:shadow-[#F778BA]/25 transition-all duration-200 font-medium"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-[#30363D]">
              <button
                onClick={() => setEditingField(null)}
                className="px-6 py-2 text-[#C9D1D9] border border-[#30363D] rounded-lg hover:bg-[#21262D] transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-6 py-2 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-lg hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-200 font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-end pt-6 border-t border-[#30363D]">
        <button
          onClick={onClose}
          className="px-8 py-3 bg-gradient-to-r from-[#58A6FF] to-[#F778BA] text-white rounded-xl hover:shadow-lg hover:shadow-[#58A6FF]/25 transition-all duration-300 hover:scale-105 font-semibold shadow-lg"
        >
          Done Managing Fields
        </button>
      </div>
    </div>
  )
}
