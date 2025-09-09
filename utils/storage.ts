/**
 * LocalStorage utilities for data persistence
 * Handles registrations, field definitions, and settings
 */

export interface Registration {
  id: string
  fullName: string
  email: string
  institution: string
  course: string
  preferredStartDate: string
  pollAnswer: "live" | "self-paced" | "weekend"
  createdAt: string
  customFields: Record<string, any>
}

export interface FieldDefinition {
  key: string
  label: string
  type: "text" | "select" | "date"
  options?: string[]
  required?: boolean
}

export interface AppSettings {
  lastExportDate?: string
  [key: string]: any
}

// Storage keys
const STORAGE_KEYS = {
  registrations: "course_registrations",
  fieldDefinitions: "course_field_definitions",
  settings: "course_settings",
} as const

// Default field definitions
const DEFAULT_FIELDS: FieldDefinition[] = [
  { key: "fullName", label: "Full Name", type: "text", required: true },
  { key: "email", label: "Email", type: "text", required: true },
  { key: "institution", label: "Institution", type: "text" },
  {
    key: "course",
    label: "Course",
    type: "select",
    required: true,
    options: [
      "Web Development Fundamentals",
      "Advanced React & TypeScript",
      "Full-Stack JavaScript",
      "UI/UX Design Principles",
      "Data Science with Python",
      "Mobile App Development",
    ],
  },
  { key: "preferredStartDate", label: "Preferred Start Date", type: "date", required: true },
  {
    key: "pollAnswer",
    label: "Learning Format Preference",
    type: "select",
    required: true,
    options: ["live", "self-paced", "weekend"],
  },
]

// Sample seed data
const SEED_DATA: Registration[] = [
  {
    id: "reg_001",
    fullName: "Alice Johnson",
    email: "alice.johnson@university.edu",
    institution: "State University",
    course: "Web Development Fundamentals",
    preferredStartDate: "2024-02-15",
    pollAnswer: "live",
    createdAt: "2024-01-15T10:30:00Z",
    customFields: {},
  },
  {
    id: "reg_002",
    fullName: "Bob Chen",
    email: "bob.chen@techcorp.com",
    institution: "Tech Corp",
    course: "Advanced React & TypeScript",
    preferredStartDate: "2024-03-01",
    pollAnswer: "self-paced",
    createdAt: "2024-01-16T14:20:00Z",
    customFields: {},
  },
  {
    id: "reg_003",
    fullName: "Carol Davis",
    email: "carol.davis@freelance.com",
    institution: "Freelancer",
    course: "UI/UX Design Principles",
    preferredStartDate: "2024-02-20",
    pollAnswer: "weekend",
    createdAt: "2024-01-17T09:15:00Z",
    customFields: {},
  },
  {
    id: "reg_004",
    fullName: "David Wilson",
    email: "david.wilson@startup.io",
    institution: "Innovation Startup",
    course: "Full-Stack JavaScript",
    preferredStartDate: "2024-03-10",
    pollAnswer: "live",
    createdAt: "2024-01-18T16:45:00Z",
    customFields: {},
  },
  {
    id: "reg_005",
    fullName: "Eva Martinez",
    email: "eva.martinez@college.edu",
    institution: "Community College",
    course: "Data Science with Python",
    preferredStartDate: "2024-02-25",
    pollAnswer: "self-paced",
    createdAt: "2024-01-19T11:30:00Z",
    customFields: {},
  },
]

// Get data from localStorage
export function getRegistrations(): Registration[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.registrations)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Error loading registrations:", error)
    return []
  }
}

export function getFieldDefinitions(): FieldDefinition[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.fieldDefinitions)
    return data ? JSON.parse(data) : DEFAULT_FIELDS
  } catch (error) {
    console.error("Error loading field definitions:", error)
    return DEFAULT_FIELDS
  }
}

export function getSettings(): AppSettings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.settings)
    return data ? JSON.parse(data) : {}
  } catch (error) {
    console.error("Error loading settings:", error)
    return {}
  }
}

// Save data to localStorage
export function saveRegistrations(registrations: Registration[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(registrations))
  } catch (error) {
    console.error("Error saving registrations:", error)
  }
}

export function saveFieldDefinitions(fields: FieldDefinition[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.fieldDefinitions, JSON.stringify(fields))
  } catch (error) {
    console.error("Error saving field definitions:", error)
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings))
  } catch (error) {
    console.error("Error saving settings:", error)
  }
}

// Initialize data with seed if empty
export function initializeData(): void {
  const existingRegistrations = getRegistrations()
  const existingFields = getFieldDefinitions()

  if (existingRegistrations.length === 0) {
    saveRegistrations(SEED_DATA)
  }

  if (existingFields.length === 0) {
    saveFieldDefinitions(DEFAULT_FIELDS)
  }
}

// Export/Import functionality
export function exportData(registrations?: Registration[]): void {
  const dataToExport = registrations || getRegistrations()
  const dataStr = JSON.stringify(dataToExport, null, 2)
  const dataBlob = new Blob([dataStr], { type: "application/json" })

  const link = document.createElement("a")
  link.href = URL.createObjectURL(dataBlob)
  link.download = `course-registrations-${new Date().toISOString().split("T")[0]}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function importData(file: File): Promise<Registration[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        if (Array.isArray(data)) {
          resolve(data)
        } else {
          reject(new Error("Invalid data format"))
        }
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = () => reject(new Error("Failed to read file"))
    reader.readAsText(file)
  })
}
