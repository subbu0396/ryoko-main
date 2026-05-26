"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useItineraryStore } from "@/stores/itinerary-store"

export function OptimizationPanel() {
  const optimizationResult = useItineraryStore((s) => s.optimizationResult)
  const applyOptimization = useItineraryStore((s) => s.applyOptimization)
  const dismissOptimization = useItineraryStore((s) => s.dismissOptimization)

  if (!optimizationResult) return null

  return (
    <div className="mb-4 rounded-xl border border-gray-100 bg-white p-4 shadow-neu-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Current:</span>
            <span className="font-medium">{optimizationResult.before} travel</span>
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400" />
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Optimized:</span>
            <span className="font-medium">{optimizationResult.after}</span>
          </div>
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
            {optimizationResult.savings}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={applyOptimization}
            className="rounded-full bg-brand-accent text-white hover:bg-brand-accent/90"
          >
            Apply Optimization
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={dismissOptimization}
            className="rounded-full"
          >
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  )
}
