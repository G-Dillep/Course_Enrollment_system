"use client"

import { useState } from "react"

interface NavigationProps {
  currentPage: "landing" | "register" | "admin"
  onPageChange: (page: "landing" | "register" | "admin") => void
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    {
      id: "landing",
      label: "Home",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      id: "register",
      label: "Register",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
      ),
    },
    {
      id: "admin",
      label: "Admin",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c-.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ] as const

  return (
    <nav
      style={{ backgroundColor: "#161B22", borderBottomColor: "#8B949E" }}
      className="fixed top-0 left-0 right-0 z-50 h-16 shadow-lg border-b"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => onPageChange("landing")}
          >
            <div
              style={{ backgroundColor: "#1E3A8A" }}
              className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md"
            >
              <span style={{ color: "#FFFFFF" }} className="font-bold text-sm">
                CE
              </span>
            </div>
            <span style={{ color: "#C9D1D9" }} className="text-xl font-bold">
              CourseEnroll
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                style={{
                  backgroundColor: currentPage === item.id ? "#1E3A8A" : "transparent",
                  color: currentPage === item.id ? "#FFFFFF" : "#C9D1D9",
                }}
                className={`px-6 py-2.5 min-w-[100px] rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 font-medium hover:scale-105 ${
                  currentPage !== item.id ? "hover:bg-opacity-10" : ""
                }`}
                onMouseEnter={(e) => {
                  if (currentPage !== item.id) {
                    e.currentTarget.style.backgroundColor = "#1E3A8A"
                    e.currentTarget.style.color = "#FFFFFF"
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentPage !== item.id) {
                    e.currentTarget.style.backgroundColor = "transparent"
                    e.currentTarget.style.color = "#C9D1D9"
                  }
                }}
              >
                {item.icon}
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            style={{ color: "#C9D1D9" }}
            className="lg:hidden p-2 rounded-lg transition-colors focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#FFFFFF"
              e.currentTarget.style.backgroundColor = "#1E3A8A"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#C9D1D9"
              e.currentTarget.style.backgroundColor = "transparent"
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div style={{ backgroundColor: "#161B22", borderTopColor: "#8B949E" }} className="lg:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id)
                    setIsMenuOpen(false)
                  }}
                  style={{
                    backgroundColor: currentPage === item.id ? "#1E3A8A" : "transparent",
                    color: currentPage === item.id ? "#FFFFFF" : "#C9D1D9",
                  }}
                  className="px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 text-left font-medium"
                  onMouseEnter={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.backgroundColor = "#1E3A8A"
                      e.currentTarget.style.color = "#FFFFFF"
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.backgroundColor = "transparent"
                      e.currentTarget.style.color = "#C9D1D9"
                    }
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
