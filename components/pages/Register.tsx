"use client"

import { useState } from "react"
import StepHeader from "../ui/StepHeader"
import TextInput from "../ui/TextInput"
import SelectInput from "../ui/SelectInput"
import DateInput from "../ui/DateInput"
import SuccessScreen from "../ui/SuccessScreen"
import { getRegistrations, saveRegistrations, getFieldDefinitions } from "../../utils/storage"
import { generateRegistrationId } from "../../utils/id"
import { validateEmail, validateDate, validateRequired } from "../../utils/validation"
import type { Registration } from "../../utils/storage"

/**
 * Registration Page Component
 * Multi-step form for course enrollment with learning preference poll
 * Steps: A) Name & Email, B) Institution & Course & Date, C) Poll, D) Success
 * Now supports dynamic custom fields with modern dark theme
 */

interface RegisterProps {
  onViewAdmin: () => void
}

interface FormData {
  fullName: string
  email: string
  institution: string
  course: string
  preferredStartDate: string
  pollAnswer: "live" | "self-paced" | "weekend" | ""
  customFields: Record<string, string>
}

interface FormErrors {
  fullName?: string
  email?: string
  institution?: string
  course?: string
  preferredStartDate?: string
  pollAnswer?: string
  [key: string]: string | undefined
}

export default function Register({ onViewAdmin }: RegisterProps) {
  const [currentStep, setCurrentStep] = useState<"A" | "B" | "C" | "success">("A")
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    institution: "",
    course: "",
    preferredStartDate: "",
    pollAnswer: "",
    customFields: {},
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [stepDirection, setStepDirection] = useState<"forward" | "backward">("forward")

  const fieldDefinitions = getFieldDefinitions()
  const courseOptions = fieldDefinitions.find((f) => f.key === "course")?.options || []
  const customFields = fieldDefinitions.filter(
    (f) => !["fullName", "email", "institution", "course", "preferredStartDate", "pollAnswer"].includes(f.key),
  )

  const pollOptions = [
    {
      value: "live" as const,
      title: "Live Instructor",
      description: "Interactive sessions with real-time feedback and Q&A",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      value: "self-paced" as const,
      title: "Self-Paced Video",
      description: "Learn at your own speed with recorded lessons and materials",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m6-10V7a3 3 0 00-3-3H6a3 3 0 00-3 3v10a3 3 0 003 3h12a3 3 0 003-3V7z"
          />
        </svg>
      ),
    },
    {
      value: "weekend" as const,
      title: "Weekend Intensive",
      description: "Concentrated learning sessions over weekends",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ]

  const validateStep = (step: "A" | "B" | "C"): boolean => {
    const newErrors: FormErrors = {}

    if (step === "A") {
      if (!validateRequired(formData.fullName)) {
        newErrors.fullName = "Full name is required (minimum 2 characters)"
      }
      if (!validateEmail(formData.email)) {
        newErrors.email = "Please enter a valid email address"
      }
    }

    if (step === "B") {
      if (!validateRequired(formData.course)) {
        newErrors.course = "Please select a course"
      }
      if (!validateDate(formData.preferredStartDate)) {
        newErrors.preferredStartDate = "Please select a future date"
      }

      customFields.forEach((field) => {
        if (field.required && !validateRequired(formData.customFields[field.key] || "")) {
          newErrors[field.key] = `${field.label} is required`
        }
      })
    }

    if (step === "C") {
      if (!formData.pollAnswer) {
        newErrors.pollAnswer = "Please select your learning format preference"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (currentStep === "A" && validateStep("A")) {
      setStepDirection("forward")
      setCurrentStep("B")
    } else if (currentStep === "B" && validateStep("B")) {
      setStepDirection("forward")
      setCurrentStep("C")
    }
  }

  const handleBack = () => {
    setStepDirection("backward")
    if (currentStep === "B") {
      setCurrentStep("A")
    } else if (currentStep === "C") {
      setCurrentStep("B")
    }
  }

  const handleSubmit = async () => {
    if (!validateStep("C")) return

    setIsSubmitting(true)

    try {
      const registrations = getRegistrations()
      const newRegistration: Registration = {
        id: generateRegistrationId(),
        fullName: formData.fullName,
        email: formData.email,
        institution: formData.institution,
        course: formData.course,
        preferredStartDate: formData.preferredStartDate,
        pollAnswer: formData.pollAnswer as "live" | "self-paced" | "weekend",
        createdAt: new Date().toISOString(),
        customFields: formData.customFields,
      }

      saveRegistrations([...registrations, newRegistration])
      setCurrentStep("success")
    } catch (error) {
      console.error("Error saving registration:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStartOver = () => {
    setFormData({
      fullName: "",
      email: "",
      institution: "",
      course: "",
      preferredStartDate: "",
      pollAnswer: "",
      customFields: {},
    })
    setErrors({})
    setCurrentStep("A")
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

  if (currentStep === "success") {
    return (
      <SuccessScreen
        onViewAdmin={onViewAdmin}
        onStartOver={handleStartOver}
        pollAnswer={formData.pollAnswer as "live" | "self-paced" | "weekend"}
      />
    )
  }

  return (
    <div className="nav-spacing min-h-screen" style={{ backgroundColor: "#0D1117" }}>
      <div className="max-w-2xl mx-auto p-6">
        <div
          className="rounded-2xl p-8 shadow-xl border transition-all duration-500"
          style={{
            backgroundColor: "#161B22",
            borderColor: "#30363D",
            boxShadow: "0 25px 50px -12px rgba(88, 166, 255, 0.1)",
          }}
        >
          <StepHeader currentStep={currentStep} totalSteps={3} />

          <div className={`${stepDirection === "forward" ? "animate-slide-in-right" : "animate-slide-in-left"}`}>
            {/* Step A: Quick Start */}
            {currentStep === "A" && (
              <div className="space-y-6">
                <TextInput
                  label="Full Name"
                  value={formData.fullName}
                  onChange={(value) => setFormData((prev) => ({ ...prev, fullName: value }))}
                  error={errors.fullName}
                  placeholder="Enter your full name"
                  required
                  autoFocus
                />

                <TextInput
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(value) => setFormData((prev) => ({ ...prev, email: value }))}
                  error={errors.email}
                  placeholder="your.email@example.com"
                  required
                />

                <div className="flex justify-end pt-6">
                  <button
                    onClick={handleNext}
                    className="px-8 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 flex items-center gap-3"
                    style={{
                      background: "linear-gradient(135deg, #58A6FF, #F778BA)",
                      color: "#FFFFFF",
                      boxShadow: "0 10px 25px rgba(88, 166, 255, 0.3)",
                      focusRingColor: "rgba(88, 166, 255, 0.5)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
                    }}
                  >
                    Next Step
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Step B: Course Details */}
            {currentStep === "B" && (
              <div className="space-y-6">
                <TextInput
                  label="Institution"
                  value={formData.institution}
                  onChange={(value) => setFormData((prev) => ({ ...prev, institution: value }))}
                  error={errors.institution}
                  placeholder="Your school, company, or organization (optional)"
                />

                <SelectInput
                  label="Course"
                  value={formData.course}
                  onChange={(value) => setFormData((prev) => ({ ...prev, course: value }))}
                  options={courseOptions}
                  error={errors.course}
                  placeholder="Select a course"
                  required
                />

                <DateInput
                  label="Preferred Start Date"
                  value={formData.preferredStartDate}
                  onChange={(value) => setFormData((prev) => ({ ...prev, preferredStartDate: value }))}
                  error={errors.preferredStartDate}
                  required
                />

                {customFields.map((field) => (
                  <div key={field.key}>
                    {field.type === "select" ? (
                      <SelectInput
                        label={field.label}
                        value={formData.customFields[field.key] || ""}
                        onChange={(value) => updateCustomField(field.key, value)}
                        options={field.options || []}
                        error={errors[field.key]}
                        placeholder={`Select ${field.label.toLowerCase()}`}
                        required={field.required}
                      />
                    ) : field.type === "date" ? (
                      <DateInput
                        label={field.label}
                        value={formData.customFields[field.key] || ""}
                        onChange={(value) => updateCustomField(field.key, value)}
                        error={errors[field.key]}
                        required={field.required}
                      />
                    ) : (
                      <TextInput
                        label={field.label}
                        value={formData.customFields[field.key] || ""}
                        onChange={(value) => updateCustomField(field.key, value)}
                        error={errors[field.key]}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        required={field.required}
                      />
                    )}
                  </div>
                ))}

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleBack}
                    className="px-6 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 flex items-center gap-3 shadow-md hover:shadow-lg"
                    style={{
                      backgroundColor: "#161B22",
                      color: "#C9D1D9",
                      borderColor: "#30363D",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#58A6FF"
                      e.currentTarget.style.backgroundColor = "#21262D"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#30363D"
                      e.currentTarget.style.backgroundColor = "#161B22"
                    }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-8 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 flex items-center gap-3"
                    style={{
                      background: "linear-gradient(135deg, #58A6FF, #F778BA)",
                      color: "#FFFFFF",
                      boxShadow: "0 10px 25px rgba(88, 166, 255, 0.3)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
                    }}
                  >
                    Continue
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Step C: Learning Preference Poll */}
            {currentStep === "C" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  {pollOptions.map((option) => (
                    <div
                      key={option.value}
                      onClick={() => setFormData((prev) => ({ ...prev, pollAnswer: option.value }))}
                      className="p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                      style={{
                        backgroundColor: formData.pollAnswer === option.value ? "#21262D" : "#161B22",
                        borderColor: formData.pollAnswer === option.value ? "#58A6FF" : "#30363D",
                        boxShadow:
                          formData.pollAnswer === option.value
                            ? "0 0 20px rgba(88, 166, 255, 0.3), 0 0 40px rgba(247, 120, 186, 0.1)"
                            : "0 4px 6px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="p-3 rounded-lg"
                          style={{
                            backgroundColor: formData.pollAnswer === option.value ? "#58A6FF20" : "#30363D",
                            color: formData.pollAnswer === option.value ? "#58A6FF" : "#8B949E",
                          }}
                        >
                          {option.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2" style={{ color: "#C9D1D9" }}>
                            {option.title}
                          </h3>
                          <p style={{ color: "#8B949E" }}>{option.description}</p>
                        </div>
                        {formData.pollAnswer === option.value && (
                          <div className="p-1 rounded-full" style={{ backgroundColor: "#58A6FF" }}>
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {errors.pollAnswer && (
                  <div
                    className="flex items-center gap-2 animate-shake"
                    style={{ color: "#F85149" }}
                    role="alert"
                    aria-live="polite"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.pollAnswer}
                  </div>
                )}

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleBack}
                    className="px-6 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 flex items-center gap-3 shadow-md hover:shadow-lg"
                    style={{
                      backgroundColor: "#161B22",
                      color: "#C9D1D9",
                      borderColor: "#30363D",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#58A6FF"
                      e.currentTarget.style.backgroundColor = "#21262D"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#30363D"
                      e.currentTarget.style.backgroundColor = "#161B22"
                    }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="px-8 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 flex items-center gap-3 disabled:hover:scale-100"
                    style={{
                      background: isSubmitting ? "#30363D" : "linear-gradient(135deg, #58A6FF, #F778BA)",
                      color: "#FFFFFF",
                      boxShadow: isSubmitting ? "none" : "0 10px 25px rgba(88, 166, 255, 0.3)",
                      opacity: isSubmitting ? 0.5 : 1,
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
                      }
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Complete Registration
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t" style={{ borderColor: "#30363D" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: "#8B949E" }}>
                Progress
              </span>
              <span className="text-sm font-medium" style={{ color: "#8B949E" }}>
                Step {currentStep === "A" ? 1 : currentStep === "B" ? 2 : 3} of 3
              </span>
            </div>
            <div className="w-full rounded-full h-2" style={{ backgroundColor: "#30363D" }}>
              <div
                className="h-2 rounded-full transition-all duration-500 ease-out"
                style={{
                  background: "linear-gradient(90deg, #58A6FF, #F778BA)",
                  width: currentStep === "A" ? "33.33%" : currentStep === "B" ? "66.66%" : "100%",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
