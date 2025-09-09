"use client"

import { useEffect } from "react"
import Register from "../../components/pages/Register"
import Navigation from "../../components/ui/Navigation"
import Footer from "../../components/ui/Footer"
import { initializeData } from "../../utils/storage"

/**
 * Registration Page Route
 * Direct URL access to registration form
 */
export default function RegisterPage() {
  useEffect(() => {
    initializeData()
    document.title = "Register for Course - Course Enrollment"
  }, [])

  const handlePageChange = (page: "landing" | "register" | "admin") => {
    const newURL = page === "landing" ? "/" : `/${page}`
    window.location.href = newURL
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navigation currentPage="register" onPageChange={handlePageChange} />

      <main>
        <Register onViewAdmin={() => handlePageChange("admin")} />
      </main>

      <Footer />
    </div>
  )
}
