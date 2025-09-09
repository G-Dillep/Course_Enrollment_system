"use client"

import { useState, useEffect } from "react"
import Landing from "../components/pages/Landing"
import Register from "../components/pages/Register"
import Admin from "../components/pages/Admin"
import Navigation from "../components/ui/Navigation"
import Footer from "../components/ui/Footer"
import { initializeData } from "../utils/storage"

/**
 * Main App Component with Modern URL-Based Routing
 * Handles proper URL routing between Landing, Registration, and Admin pages
 * Features professional dark theme and smooth transitions
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState<"landing" | "register" | "admin">("landing")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    initializeData()

    const updatePageFromURL = () => {
      const path = window.location.pathname
      const hash = window.location.hash.slice(1)

      if (path === "/register" || hash === "register") {
        setCurrentPage("register")
      } else if (path === "/admin" || hash === "admin") {
        setCurrentPage("admin")
      } else {
        setCurrentPage("landing")
      }
    }

    updatePageFromURL()

    // Listen for browser back/forward navigation
    const handlePopState = () => {
      updatePageFromURL()
    }

    window.addEventListener("popstate", handlePopState)
    window.addEventListener("hashchange", updatePageFromURL)

    setIsLoading(false)

    return () => {
      window.removeEventListener("popstate", handlePopState)
      window.removeEventListener("hashchange", updatePageFromURL)
    }
  }, [])

  const handlePageChange = (page: "landing" | "register" | "admin") => {
    setCurrentPage(page)

    const newURL = page === "landing" ? "/" : `/${page}`
    window.history.pushState({ page }, "", newURL)

    // Update document title based on current page
    const titles = {
      landing: "Course Enrollment Platform",
      register: "Register for Course - Course Enrollment",
      admin: "Admin Dashboard - Course Enrollment",
    }
    document.title = titles[page]
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            <div
              className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-accent rounded-full animate-spin animate-reverse"
              style={{ animationDuration: "1.5s" }}
            ></div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-gradient mb-2">Loading Platform</div>
            <div className="text-muted animate-pulse">Preparing your experience...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />

      <main className="transition-all duration-700 ease-out">
        <div className={`transition-opacity duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}>
          {currentPage === "landing" && <Landing onNavigate={handlePageChange} />}
          {currentPage === "register" && <Register onViewAdmin={() => handlePageChange("admin")} />}
          {currentPage === "admin" && <Admin />}
        </div>
      </main>

      <Footer />
    </div>
  )
}
