/**
 * Simple unique ID generator
 * Creates unique IDs for registrations and other entities
 */

export function generateId(prefix = "id"): string {
  const timestamp = Date.now().toString(36)
  const randomPart = Math.random().toString(36).substring(2, 8)
  return `${prefix}_${timestamp}_${randomPart}`
}

export function generateRegistrationId(): string {
  return generateId("reg")
}
