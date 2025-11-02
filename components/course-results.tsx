"use client"

interface Module {
  module: number
  title: string
  duration: string
}

interface CourseData {
  title: string
  level: string
  description: string
  plan: Module[]
}

interface CourseResultsProps {
  data: CourseData
}

export default function CourseResults({ data }: CourseResultsProps) {
  return (
    <div className="space-y-6">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-white shadow-md">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
            <p className="text-blue-100 mb-3">{data.description}</p>
            <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              {data.level} Level
            </div>
          </div>
        </div>
      </div>

      {/* Course Modules */}
      <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Course Curriculum</h3>
        <div className="space-y-3">
          {data.plan.map((module, index) => (
            <div
              key={module.module}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-border/50"
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-semibold">
                  {module.module}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{module.title}</p>
              </div>
              <div className="flex-shrink-0">
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                  {module.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">{data.plan.length}</div>
          <div className="text-xs text-muted-foreground">Modules</div>
        </div>
        <div className="bg-white border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {data.plan.reduce((sum, m) => sum + Number.parseInt(m.duration), 0)}h
          </div>
          <div className="text-xs text-muted-foreground">Total Duration</div>
        </div>
        <div className="bg-white border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">{data.level}</div>
          <div className="text-xs text-muted-foreground">Level</div>
        </div>
      </div>
    </div>
  )
}
