"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import CourseForm from "@/components/course-form"
import CourseResults from "@/components/course-results"

export default function Dashboard() {
  const [courseData, setCourseData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleGenerateCourse = async (formData: {
    topic: string
    audience: string
    level: string
  }) => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setCourseData({
        title: `${formData.topic} Course for ${formData.audience}`,
        level: formData.level,
        plan: [
          { module: 1, title: "Introduction", duration: "2 hours" },
          { module: 2, title: "Fundamentals", duration: "4 hours" },
          { module: 3, title: "Intermediate Concepts", duration: "4 hours" },
          { module: 4, title: "Advanced Topics", duration: "3 hours" },
          { module: 5, title: "Project & Assessment", duration: "2 hours" },
        ],
        description: `A comprehensive ${formData.level.toLowerCase()} level course on ${formData.topic} designed specifically for ${formData.audience}.`,
      })
      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-4">Generate your course with AI</h1>
          <p className="text-lg text-muted-foreground">
            Create a structured course curriculum in minutes using AI-powered generation
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div>
            <Card className="p-8 border border-border shadow-sm">
              <CourseForm onSubmit={handleGenerateCourse} isLoading={isLoading} />
            </Card>
          </div>

          {/* Results Section */}
          <div>
            {courseData ? (
              <CourseResults data={courseData} />
            ) : (
              <Card className="p-8 border border-border bg-gradient-to-br from-blue-50 to-white">
                <div className="flex flex-col items-center justify-center h-full min-h-96 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m0 0h6M6 12a6 6 0 1112 0 6 6 0 01-12 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No course generated yet</h3>
                  <p className="text-muted-foreground">
                    Fill in the details and click "Generate Course" to see your AI-generated curriculum
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
