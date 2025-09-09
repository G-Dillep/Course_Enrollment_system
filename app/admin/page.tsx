"use client"

import { useEffect } from "react"
import Admin from "../../components/pages/Admin"
import Navigation from "../../components/ui/Navigation"
import Footer from "../../components/ui/Footer"
import { initializeData } from "../../utils/storage"

/**
 * Admin Dashboard Page Route
 * Direct URL access to admin dashboard
 */
export default function AdminPage() {
  useEffect(() => {
    initializeData()
    document.title = "Admin Dashboard - Course Enrollment"
  }, [])

  const handlePageChange = (page: "landing" | "register" | "admin") => {
    const newURL = page === "landing" ? "/" : `/${page}`
    window.location.href = newURL
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navigation currentPage="admin" onPageChange={handlePageChange} />

      <main>
        <Admin />
      </main>

      <Footer />
    </div>
  )
}
