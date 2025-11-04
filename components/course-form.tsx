"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface CourseFormProps {
  onSubmit?: (data: { topic: string; audience: string; level: string }) => void
  isLoading?: boolean
}

export default function CourseForm({ onSubmit, isLoading = false }: CourseFormProps) {
  const [topic, setTopic] = useState("")
  const [audience, setAudience] = useState("")
  const [level, setLevel] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic || !audience || !level) return

    setLoading(true)
    setResult("")

    try {
      const response = await fetch("/api/generate-course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, audience, level }),
      })

      const data = await response.json()
      setResult(data.course || "Erreur lors de la génération du cours.")
    } catch (error) {
      console.error(error)
      setResult("Erreur lors de la requête à l'API.")
    } finally {
      setLoading(false)
    }
  }

  const isValid = topic && audience && level

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Course Topic</label>
          <Input
            placeholder="e.g., React Development, Digital Marketing, Data Science"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="h-11 border-border"
          />
          <p className="text-xs text-muted-foreground mt-1">
            What subject would you like to create a course on?
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Target Audience</label>
          <Input
            placeholder="e.g., Web developers, Beginners, Business professionals"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="h-11 border-border"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Who is this course designed for?
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Difficulty Level</label>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="h-11 border-border">
              <SelectValue placeholder="Select a level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground mt-1">
            What difficulty level should the course be?
          </p>
        </div>

        <Button
          type="submit"
          disabled={!isValid || loading}
          className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90"
        >
          {loading ? "Generating..." : "Generate Course"}
        </Button>
      </form>

      {result && (
        <div className="mt-6 p-4 border rounded-lg bg-muted whitespace-pre-line">
          {result}
        </div>
      )}
    </>
  )
}
