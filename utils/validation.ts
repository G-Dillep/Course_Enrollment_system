/**
 * Form validation utilities
 * Provides validation functions for form inputs
 */

export function validateRequired(value: string, minLength = 2): boolean {
  return value.trim().length >= minLength
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.trim())
}

export function validateDate(dateString: string): boolean {
  if (!dateString) return false

  const selectedDate = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0) // Reset time to start of day

  return selectedDate >= today
}

export function validatePollAnswer(answer: string): boolean {
  return ["live", "self-paced", "weekend"].includes(answer)
}
