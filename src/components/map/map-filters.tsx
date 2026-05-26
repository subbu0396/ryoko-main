"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PLACE_CATEGORIES } from "@/lib/constants"
import { useMapState } from "@/hooks/use-map-state"
import { Checkbox } from "@/components/ui/checkbox"
import type { PlaceCategory } from "@/types"
import type { DaySlot } from "@/types"
import { cn } from "@/lib/utils"

interface MapFiltersProps {
  daySlots: DaySlot[]
}

export function MapFilters({ daySlots }: MapFiltersProps) {
  const [expanded, setExpanded] = useState(true)
  const {
    categoryFilters,
    activeDayFilter,
    verifiedOnly,
    toggleCategory,
    setDayFilter,
    setVerifiedOnly,
  } = useMapState()

  return (
    <div className="absolute top-4 right-4 z-20 w-64 rounded-xl bg-white/80 p-4 shadow-lg backdrop-blur-lg">
      <Button
        variant="ghost"
        aria-label="Toggle filters"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between text-sm font-semibold text-gray-700 h-auto p-0"
      >
        Filters
        {expanded ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </Button>

      {expanded && (
        <div className="mt-3 space-y-4">
          {/* Category toggles */}
          <div>
            <p className="mb-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
              Categories
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PLACE_CATEGORIES.map((cat) => {
                const active = categoryFilters[cat.value as PlaceCategory]
                return (
                  <Button
                    key={cat.value}
                    variant={active ? "default" : "outline"}
                    size="xs"
                    onClick={() => toggleCategory(cat.value as PlaceCategory)}
                    className={cn(
                      "rounded-full",
                      active
                        ? "text-white border-transparent"
                        : "bg-white text-gray-600"
                    )}
                    style={active ? { backgroundColor: cat.iconColor } : undefined}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.iconColor }}
                    />
                    {cat.label}
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Day filter */}
          <div>
            <p className="mb-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
              Day
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Button
                size="xs"
                variant={activeDayFilter === null ? "default" : "outline"}
                onClick={() => setDayFilter(null)}
                className={cn(
                  "rounded-full",
                  activeDayFilter === null && "bg-brand-accent text-white hover:bg-brand-accent/90"
                )}
              >
                All
              </Button>
              {daySlots.map((slot) => (
                <Button
                  key={slot.dayNumber}
                  size="xs"
                  variant={activeDayFilter === slot.dayNumber ? "default" : "outline"}
                  onClick={() => setDayFilter(slot.dayNumber)}
                  className={cn(
                    "rounded-full",
                    activeDayFilter === slot.dayNumber && "bg-brand-accent text-white hover:bg-brand-accent/90"
                  )}
                >
                  Day {slot.dayNumber}
                </Button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs text-gray-600">
              <Checkbox
                checked={verifiedOnly}
                onCheckedChange={(checked) => setVerifiedOnly(checked === true)}
              />
              Verified Only
            </label>
          </div>
        </div>
      )}
    </div>
  )
}
