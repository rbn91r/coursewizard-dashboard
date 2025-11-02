"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface CourseFormProps {
  onSubmit: (data: { topic: string; audience: string; level: string }) => void
  isLoading: boolean
}

export default function CourseForm({ onSubmit, isLoading }: CourseFormProps) {
  const [topic, setTopic] = useState("")
  const [audience, setAudience] = useState("")
  const [level, setLevel] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (topic && audience && level) {
      onSubmit({ topic, audience, level })
    }
  }

  const isValid = topic && audience && level

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">Course Topic</label>
        <Input
          placeholder="e.g., React Development, Digital Marketing, Data Science"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="h-11 border-border"
        />
        <p className="text-xs text-muted-foreground mt-1">What subject would you like to create a course on?</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">Target Audience</label>
        <Input
          placeholder="e.g., Web developers, Beginners, Business professionals"
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          className="h-11 border-border"
        />
        <p className="text-xs text-muted-foreground mt-1">Who is this course designed for?</p>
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
        <p className="text-xs text-muted-foreground mt-1">What difficulty level should the course be?</p>
      </div>

      <Button
        type="submit"
        disabled={!isValid || isLoading}
        className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            </svg>
            Generating...
          </span>
        ) : (
          "Generate Course"
        )}
      </Button>
    </form>
  )
}
