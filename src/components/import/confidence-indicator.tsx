"use client"

import { cn } from "@/lib/utils"

interface ConfidenceIndicatorProps {
  score: number
  className?: string
}

function getColorClasses(score: number) {
  if (score >= 80) return { bar: "bg-green-500", text: "text-green-600" }
  if (score >= 60) return { bar: "bg-yellow-500", text: "text-yellow-600" }
  return { bar: "bg-red-500", text: "text-red-600" }
}

export function ConfidenceIndicator({ score, className }: ConfidenceIndicatorProps) {
  const colors = getColorClasses(score)

  return (
    <div
      className={cn("flex items-center gap-3", className)}
      aria-label={`Confidence score: ${score}%`}
    >
      <span className="text-sm text-gray-500">Confidence</span>
      <div className="h-2 flex-1 rounded-full bg-gray-200">
        <div
          className={cn("h-full rounded-full transition-all", colors.bar)}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      <span className={cn("font-mono text-sm font-medium", colors.text)}>
        {score}%
      </span>
    </div>
  )
}
