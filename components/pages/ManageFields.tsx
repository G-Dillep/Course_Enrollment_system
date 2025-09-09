"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Trash2,
  Edit,
  Plus,
  Settings,
  Database,
  Type,
  List,
  Calendar,
  Mail,
  Hash,
  FileText,
  Shield,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useIsMobile } from "@/hooks/use-mobile"

interface CustomField {
  id: string
  name: string
  type: "text" | "email" | "number" | "date" | "select"
  required: boolean
  options?: string[]
  placeholder?: string
}

export default function ManageFields() {
  const isMobile = useIsMobile()

  const [fields, setFields] = useState<CustomField[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingField, setEditingField] = useState<CustomField | null>(null)
  const [newField, setNewField] = useState<Partial<CustomField>>({
    name: "",
    type: "text",
    required: false,
    options: [],
    placeholder: "",
  })

  useEffect(() => {
    loadFields()
  }, [])

  const loadFields = () => {
    const savedFields = localStorage.getItem("customFields")
    if (savedFields) {
      setFields(JSON.parse(savedFields))
    }
  }

  const saveFields = (updatedFields: CustomField[]) => {
    localStorage.setItem("customFields", JSON.stringify(updatedFields))
    setFields(updatedFields)
  }

  const addField = () => {
    if (!newField.name) {
      toast({
        title: "Error",
        description: "Field name is required",
        variant: "destructive",
      })
      return
    }

    const field: CustomField = {
      id: Date.now().toString(),
      name: newField.name,
      type: newField.type || "text",
      required: newField.required || false,
      options: newField.type === "select" ? newField.options : undefined,
      placeholder: newField.placeholder || "",
    }

    const updatedFields = [...fields, field]
    saveFields(updatedFields)
    setNewField({ name: "", type: "text", required: false, options: [], placeholder: "" })
    setIsAddDialogOpen(false)

    toast({
      title: "Success",
      description: "Field added successfully",
    })
  }

  const editField = (field: CustomField) => {
    setEditingField(field)
    setNewField({ ...field })
    setIsEditDialogOpen(true)
  }

  const updateField = () => {
    if (!newField.name || !editingField) {
      toast({
        title: "Error",
        description: "Field name is required",
        variant: "destructive",
      })
      return
    }

    const updatedFields = fields.map((field) =>
      field.id === editingField.id
        ? {
            ...field,
            name: newField.name!,
            type: newField.type!,
            required: newField.required!,
            options: newField.type === "select" ? newField.options : undefined,
            placeholder: newField.placeholder || "",
          }
        : field,
    )

    saveFields(updatedFields)
    setIsEditDialogOpen(false)
    setEditingField(null)
    setNewField({ name: "", type: "text", required: false, options: [], placeholder: "" })

    toast({
      title: "Success",
      description: "Field updated successfully",
    })
  }

  const deleteField = (fieldId: string) => {
    const updatedFields = fields.filter((field) => field.id !== fieldId)
    saveFields(updatedFields)

    toast({
      title: "Success",
      description: "Field deleted successfully",
    })
  }

  const getFieldIcon = (type: string) => {
    switch (type) {
      case "email":
        return <Mail className="h-5 w-5 text-primary" />
      case "number":
        return <Hash className="h-5 w-5 text-primary" />
      case "date":
        return <Calendar className="h-5 w-5 text-primary" />
      case "select":
        return <List className="h-5 w-5 text-primary" />
      default:
        return <Type className="h-5 w-5 text-primary" />
    }
  }

  const getFieldStats = () => {
    const totalFields = fields.length
    const requiredFields = fields.filter((f) => f.required).length
    const fieldTypes = fields.reduce(
      (acc, field) => {
        acc[field.type] = (acc[field.type] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return { totalFields, requiredFields, fieldTypes }
  }

  const stats = getFieldStats()

  const FieldDialog = ({
    isOpen,
    onOpenChange,
    title,
    onSubmit,
  }: {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    title: string
    onSubmit: () => void
  }) => (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className={`${isMobile ? "max-w-[95vw] mx-2" : "max-w-md"} backdrop-blur-xl border`}
        style={{
          backgroundColor: "#161B22",
          borderColor: "#30363D",
        }}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: "#C9D1D9" }}>
            <Settings className="h-5 w-5" style={{ color: "#58A6FF" }} />
            {title}
          </DialogTitle>
          <DialogDescription style={{ color: "#8B949E" }}>
            Configure the field properties and validation rules.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fieldName" className="font-medium" style={{ color: "#C9D1D9" }}>
              Field Name
            </Label>
            <Input
              id="fieldName"
              value={newField.name || ""}
              onChange={(e) => setNewField({ ...newField, name: e.target.value })}
              placeholder="Enter field name"
              className="transition-all duration-200"
              style={{
                backgroundColor: "#0D1117",
                borderColor: "#30363D",
                color: "#C9D1D9",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#58A6FF"
                e.target.style.boxShadow = "0 0 0 2px rgba(88, 166, 255, 0.2)"
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#30363D"
                e.target.style.boxShadow = "none"
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fieldType" className="font-medium" style={{ color: "#C9D1D9" }}>
              Field Type
            </Label>
            <Select value={newField.type} onValueChange={(value: any) => setNewField({ ...newField, type: value })}>
              <SelectTrigger
                className="transition-all duration-200"
                style={{
                  backgroundColor: "#0D1117",
                  borderColor: "#30363D",
                  color: "#C9D1D9",
                }}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                className="backdrop-blur-xl border"
                style={{
                  backgroundColor: "#161B22",
                  borderColor: "#30363D",
                }}
              >
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="number">Number</SelectItem>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="select">Select</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {newField.type === "select" && (
            <div className="space-y-2">
              <Label htmlFor="fieldOptions" className="font-medium" style={{ color: "#C9D1D9" }}>
                Options (comma-separated)
              </Label>
              <Input
                id="fieldOptions"
                value={newField.options?.join(", ") || ""}
                onChange={(e) =>
                  setNewField({
                    ...newField,
                    options: e.target.value
                      .split(",")
                      .map((opt) => opt.trim())
                      .filter((opt) => opt),
                  })
                }
                placeholder="Option 1, Option 2, Option 3"
                className="transition-all duration-200"
                style={{
                  backgroundColor: "#0D1117",
                  borderColor: "#30363D",
                  color: "#C9D1D9",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#58A6FF"
                  e.target.style.boxShadow = "0 0 0 2px rgba(88, 166, 255, 0.2)"
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#30363D"
                  e.target.style.boxShadow = "none"
                }}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="fieldPlaceholder" className="font-medium" style={{ color: "#C9D1D9" }}>
              Placeholder
            </Label>
            <Input
              id="fieldPlaceholder"
              value={newField.placeholder || ""}
              onChange={(e) => setNewField({ ...newField, placeholder: e.target.value })}
              placeholder="Enter placeholder text"
              className="transition-all duration-200"
              style={{
                backgroundColor: "#0D1117",
                borderColor: "#30363D",
                color: "#C9D1D9",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#58A6FF"
                e.target.style.boxShadow = "0 0 0 2px rgba(88, 166, 255, 0.2)"
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#30363D"
                e.target.style.boxShadow = "none"
              }}
            />
          </div>

          <div
            className="flex items-center space-x-2 p-3 rounded-lg border"
            style={{
              backgroundColor: "#0D1117",
              borderColor: "#30363D",
            }}
          >
            <input
              type="checkbox"
              id="fieldRequired"
              checked={newField.required || false}
              onChange={(e) => setNewField({ ...newField, required: e.target.checked })}
              className="rounded w-4 h-4"
              style={{
                accentColor: "#58A6FF",
              }}
            />
            <Label htmlFor="fieldRequired" className="font-medium" style={{ color: "#C9D1D9" }}>
              Required field
            </Label>
          </div>
        </div>

        <DialogFooter className={isMobile ? "flex-col gap-2" : ""}>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className={`transition-all duration-200 ${isMobile ? "w-full" : ""}`}
            style={{
              borderColor: "#30363D",
              color: "#C9D1D9",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#21262D"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent"
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            className={`shadow-lg transition-all duration-200 ${isMobile ? "w-full" : ""}`}
            style={{
              background: "linear-gradient(135deg, #58A6FF, #F778BA)",
              color: "#FFFFFF",
              border: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(88, 166, 255, 0.3)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
              e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)"
            }}
          >
            {title.includes("Add") ? "Add Field" : "Update Field"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: "#0D1117" }}>
      {/* Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(88, 166, 255, 0.05), transparent 50%)",
        }}
      />

      {/* Header Section */}
      <div
        className="relative border-b backdrop-blur-sm"
        style={{
          background: "linear-gradient(90deg, rgba(88, 166, 255, 0.05), rgba(247, 120, 186, 0.05))",
          borderColor: "#30363D",
        }}
      >
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isMobile ? "py-6" : "py-12"}`}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
            <div className="flex items-start space-x-4 sm:space-x-6">
              <div
                className={`${isMobile ? "p-3" : "p-4"} rounded-2xl shadow-lg backdrop-blur-sm border`}
                style={{
                  background: "linear-gradient(135deg, rgba(88, 166, 255, 0.2), rgba(247, 120, 186, 0.2))",
                  borderColor: "rgba(88, 166, 255, 0.1)",
                }}
              >
                <Database className={`${isMobile ? "h-8 w-8" : "h-10 w-10"}`} style={{ color: "#58A6FF" }} />
              </div>
              <div className="space-y-2">
                <h1 className={`${isMobile ? "text-2xl" : "text-4xl"} font-bold`} style={{ color: "#FFFFFF" }}>
                  Field Management
                </h1>
                <p className={`${isMobile ? "text-base" : "text-lg"} max-w-2xl`} style={{ color: "#8B949E" }}>
                  Design and configure custom fields for your registration forms with advanced validation and styling
                  options
                </p>
                <div
                  className={`flex ${isMobile ? "flex-col gap-3" : "items-center gap-6"} mt-4 pt-4 border-t`}
                  style={{ borderColor: "#30363D" }}
                >
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" style={{ color: "#58A6FF" }} />
                    <span className="text-sm" style={{ color: "#8B949E" }}>
                      <span className="font-semibold" style={{ color: "#C9D1D9" }}>
                        {stats.totalFields}
                      </span>{" "}
                      Total Fields
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4" style={{ color: "#F778BA" }} />
                    <span className="text-sm" style={{ color: "#8B949E" }}>
                      <span className="font-semibold" style={{ color: "#C9D1D9" }}>
                        {stats.requiredFields}
                      </span>{" "}
                      Required
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4" style={{ color: "#58A6FF" }} />
                    <span className="text-sm" style={{ color: "#8B949E" }}>
                      <span className="font-semibold" style={{ color: "#C9D1D9" }}>
                        {Object.keys(stats.fieldTypes).length}
                      </span>{" "}
                      Types
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`flex ${isMobile ? "w-full" : "flex-col sm:flex-row"} gap-3`}>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className={`shadow-lg transition-all duration-200 px-6 py-3 ${isMobile ? "w-full" : ""}`}
                    style={{
                      background: "linear-gradient(135deg, #58A6FF, #F778BA)",
                      color: "#FFFFFF",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
                      e.currentTarget.style.boxShadow = "0 10px 25px rgba(88, 166, 255, 0.3)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
                      e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)"
                    }}
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add New Field
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isMobile ? "py-6" : "py-12"}`}>
        {fields.length === 0 ? (
          <div className="text-center py-12 lg:py-20">
            <Card
              className="backdrop-blur-xl max-w-2xl mx-auto shadow-2xl border"
              style={{
                backgroundColor: "#161B22",
                borderColor: "#30363D",
              }}
            >
              <CardContent className={`${isMobile ? "p-6" : "p-12"}`}>
                <div className="mb-6 lg:mb-8">
                  <div
                    className={`p-4 lg:p-6 rounded-full ${isMobile ? "w-16 h-16" : "w-24 h-24"} mx-auto mb-4 lg:mb-6 flex items-center justify-center`}
                    style={{
                      background: "linear-gradient(135deg, rgba(88, 166, 255, 0.1), rgba(247, 120, 186, 0.1))",
                    }}
                  >
                    <Database className={`${isMobile ? "h-8 w-8" : "h-12 w-12"}`} style={{ color: "#58A6FF" }} />
                  </div>
                  <CardTitle
                    className={`${isMobile ? "text-xl" : "text-2xl"} font-bold mb-3`}
                    style={{ color: "#C9D1D9" }}
                  >
                    No Custom Fields Yet
                  </CardTitle>
                  <CardDescription
                    className={`${isMobile ? "text-base" : "text-lg"} leading-relaxed`}
                    style={{ color: "#8B949E" }}
                  >
                    Transform your registration forms with custom fields. Add text inputs, dropdowns, date pickers, and
                    more to collect exactly the information you need.
                  </CardDescription>
                </div>

                <div
                  className={`grid ${isMobile ? "grid-cols-2 gap-3" : "grid-cols-2 md:grid-cols-4 gap-4"} mb-6 lg:mb-8`}
                >
                  <div
                    className={`${isMobile ? "p-3" : "p-4"} rounded-lg border`}
                    style={{
                      backgroundColor: "#0D1117",
                      borderColor: "#30363D",
                    }}
                  >
                    <Type className={`${isMobile ? "h-5 w-5" : "h-6 w-6"} mx-auto mb-2`} style={{ color: "#58A6FF" }} />
                    <p className={`${isMobile ? "text-xs" : "text-xs"}`} style={{ color: "#8B949E" }}>
                      Text Fields
                    </p>
                  </div>
                  <div
                    className={`${isMobile ? "p-3" : "p-4"} rounded-lg border`}
                    style={{
                      backgroundColor: "#0D1117",
                      borderColor: "#30363D",
                    }}
                  >
                    <Mail className={`${isMobile ? "h-5 w-5" : "h-6 w-6"} mx-auto mb-2`} style={{ color: "#58A6FF" }} />
                    <p className={`${isMobile ? "text-xs" : "text-xs"}`} style={{ color: "#8B949E" }}>
                      Email Fields
                    </p>
                  </div>
                  <div
                    className={`${isMobile ? "p-3" : "p-4"} rounded-lg border`}
                    style={{
                      backgroundColor: "#0D1117",
                      borderColor: "#30363D",
                    }}
                  >
                    <Calendar
                      className={`${isMobile ? "h-5 w-5" : "h-6 w-6"} mx-auto mb-2`}
                      style={{ color: "#58A6FF" }}
                    />
                    <p className={`${isMobile ? "text-xs" : "text-xs"}`} style={{ color: "#8B949E" }}>
                      Date Pickers
                    </p>
                  </div>
                  <div
                    className={`${isMobile ? "p-3" : "p-4"} rounded-lg border`}
                    style={{
                      backgroundColor: "#0D1117",
                      borderColor: "#30363D",
                    }}
                  >
                    <List className={`${isMobile ? "h-5 w-5" : "h-6 w-6"} mx-auto mb-2`} style={{ color: "#58A6FF" }} />
                    <p className={`${isMobile ? "text-xs" : "text-xs"}`} style={{ color: "#8B949E" }}>
                      Dropdowns
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => setIsAddDialogOpen(true)}
                  className={`shadow-lg transition-all duration-200 px-6 lg:px-8 py-3 ${isMobile ? "text-base w-full" : "text-lg"}`}
                  style={{
                    background: "linear-gradient(135deg, #58A6FF, #F778BA)",
                    color: "#FFFFFF",
                    border: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, #F778BA, #58A6FF)"
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(88, 166, 255, 0.3)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, #58A6FF, #F778BA)"
                    e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)"
                  }}
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Create Your First Field
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Field Type Statistics */}
            <div className={`grid ${isMobile ? "grid-cols-2 gap-3" : "grid-cols-1 md:grid-cols-4 gap-4"} mb-6 lg:mb-8`}>
              <Card
                className="backdrop-blur-sm border"
                style={{
                  backgroundColor: "#161B22",
                  borderColor: "#30363D",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#8B949E" }}>
                        Total Fields
                      </p>
                      <p className="text-2xl font-bold" style={{ color: "#C9D1D9" }}>
                        {stats.totalFields}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(88, 166, 255, 0.1)" }}>
                      <Database className="h-6 w-6" style={{ color: "#58A6FF" }} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="backdrop-blur-sm border"
                style={{
                  backgroundColor: "#161B22",
                  borderColor: "#30363D",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#8B949E" }}>
                        Required
                      </p>
                      <p className="text-2xl font-bold" style={{ color: "#C9D1D9" }}>
                        {stats.requiredFields}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(247, 120, 186, 0.1)" }}>
                      <Shield className="h-6 w-6" style={{ color: "#F778BA" }} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="backdrop-blur-sm border"
                style={{
                  backgroundColor: "#161B22",
                  borderColor: "#30363D",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#8B949E" }}>
                        Field Types
                      </p>
                      <p className="text-2xl font-bold" style={{ color: "#C9D1D9" }}>
                        {Object.keys(stats.fieldTypes).length}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(88, 166, 255, 0.1)" }}>
                      <PieChart className="h-6 w-6" style={{ color: "#58A6FF" }} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="backdrop-blur-sm border"
                style={{
                  backgroundColor: "#161B22",
                  borderColor: "#30363D",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#8B949E" }}>
                        Completion
                      </p>
                      <p className="text-2xl font-bold" style={{ color: "#C9D1D9" }}>
                        {Math.round((stats.requiredFields / Math.max(stats.totalFields, 1)) * 100)}%
                      </p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(247, 120, 186, 0.1)" }}>
                      <TrendingUp className="h-6 w-6" style={{ color: "#F778BA" }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Fields Grid */}
            <div className="grid gap-4 lg:gap-6">
              {fields.map((field, index) => (
                <Card
                  key={field.id}
                  className="backdrop-blur-sm border hover:-translate-y-1 transition-all duration-300 hover:shadow-lg"
                  style={{
                    backgroundColor: "#161B22",
                    borderColor: "#30363D",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#21262D"
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(88, 166, 255, 0.1)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#161B22"
                    e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)"
                  }}
                >
                  <CardContent className={`${isMobile ? "p-4" : "p-8"}`}>
                    <div className={`flex ${isMobile ? "flex-col gap-4" : "items-start justify-between"}`}>
                      <div className={`flex ${isMobile ? "flex-col gap-3" : "items-start space-x-6"} flex-1`}>
                        <div
                          className={`${isMobile ? "p-3 self-start" : "p-4"} rounded-xl shadow-sm border`}
                          style={{
                            background: "linear-gradient(135deg, rgba(88, 166, 255, 0.15), rgba(247, 120, 186, 0.15))",
                            borderColor: "rgba(88, 166, 255, 0.1)",
                          }}
                        >
                          {getFieldIcon(field.type)}
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className={`flex ${isMobile ? "flex-col gap-2" : "items-center gap-3"}`}>
                            <h3
                              className={`${isMobile ? "text-lg" : "text-xl"} font-semibold`}
                              style={{ color: "#C9D1D9" }}
                            >
                              {field.name}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {field.required && (
                                <span
                                  className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border"
                                  style={{
                                    backgroundColor: "rgba(247, 120, 186, 0.1)",
                                    color: "#F778BA",
                                    borderColor: "rgba(247, 120, 186, 0.2)",
                                  }}
                                >
                                  <Shield className="h-3 w-3" />
                                  Required
                                </span>
                              )}
                              <span
                                className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border"
                                style={{
                                  backgroundColor: "#0D1117",
                                  color: "#8B949E",
                                  borderColor: "#30363D",
                                }}
                              >
                                <span className="capitalize">{field.type}</span>
                              </span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {field.placeholder && (
                              <p className="flex items-center gap-2" style={{ color: "#8B949E" }}>
                                <FileText className="h-4 w-4" />
                                Placeholder: "{field.placeholder}"
                              </p>
                            )}
                            {field.options && field.options.length > 0 && (
                              <div className="flex items-start gap-2">
                                <List className="h-4 w-4 mt-0.5" style={{ color: "#8B949E" }} />
                                <div>
                                  <p className="text-sm font-medium mb-1" style={{ color: "#C9D1D9" }}>
                                    Available Options:
                                  </p>
                                  <div className={`flex flex-wrap gap-2 ${isMobile ? "max-w-full" : ""}`}>
                                    {field.options.map((option, idx) => (
                                      <span
                                        key={idx}
                                        className={`text-xs px-2 py-1 rounded border ${isMobile ? "break-all" : ""}`}
                                        style={{
                                          backgroundColor: "#0D1117",
                                          color: "#8B949E",
                                          borderColor: "#30363D",
                                        }}
                                      >
                                        {option}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className={`flex ${isMobile ? "w-full gap-2" : "items-center space-x-3"}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => editField(field)}
                          className={`transition-all duration-200 px-4 py-2 ${isMobile ? "flex-1" : ""}`}
                          style={{
                            borderColor: "#30363D",
                            color: "#C9D1D9",
                            backgroundColor: "transparent",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = "#58A6FF"
                            e.currentTarget.style.backgroundColor = "rgba(88, 166, 255, 0.1)"
                            e.currentTarget.style.color = "#58A6FF"
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = "#30363D"
                            e.currentTarget.style.backgroundColor = "transparent"
                            e.currentTarget.style.color = "#C9D1D9"
                          }}
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteField(field.id)}
                          className={`transition-all duration-200 px-4 py-2 ${isMobile ? "flex-1" : ""}`}
                          style={{
                            borderColor: "#30363D",
                            color: "#F85149",
                            backgroundColor: "transparent",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = "#F85149"
                            e.currentTarget.style.backgroundColor = "rgba(248, 81, 73, 0.1)"
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = "#30363D"
                            e.currentTarget.style.backgroundColor = "transparent"
                          }}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Field Dialog */}
      <FieldDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        title="Add New Field"
        onSubmit={addField}
      />

      {/* Edit Field Dialog */}
      <FieldDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        title="Edit Field"
        onSubmit={updateField}
      />
    </div>
  )
}
