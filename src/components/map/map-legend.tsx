"use client"

import { PLACE_CATEGORIES } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface MapLegendProps {
  routeActive?: boolean
}

export function MapLegend({ routeActive = false }: MapLegendProps) {
  return (
    <div
      className={cn(
        "absolute left-4 z-20 rounded-lg bg-white/80 p-3 shadow-md backdrop-blur-lg transition-all",
        routeActive ? "bottom-20" : "bottom-4"
      )}
    >
      <p className="mb-1.5 text-xs font-semibold text-gray-700">Legend</p>
      <div className="space-y-1">
        {PLACE_CATEGORIES.map((cat) => (
          <div key={cat.value} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: cat.iconColor }}
            />
            <span className="text-xs text-gray-600">{cat.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-400">Numbers indicate assigned day</p>
    </div>
  )
}
