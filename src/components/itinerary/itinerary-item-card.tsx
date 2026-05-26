"use client"

import { ChevronUp, ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePlaceStore } from "@/stores/place-store"
import { useItineraryStore } from "@/stores/itinerary-store"
import { CategoryBadge } from "@/components/shared/category-badge"

interface ItineraryItemCardProps {
  placeId: string
  dayNumber: number
  index: number
  totalItems: number
}

export function ItineraryItemCard({
  placeId,
  dayNumber,
  index,
  totalItems,
}: ItineraryItemCardProps) {
  const placeCards = usePlaceStore((s) => s.placeCards)
  const reorderPlaces = useItineraryStore((s) => s.reorderPlaces)
  const removePlaceFromDay = useItineraryStore((s) => s.removePlaceFromDay)

  const place = placeCards.find((p) => p.id === placeId)

  if (!place) {
    return (
      <div className="rounded-lg bg-gray-50 p-3 text-xs text-gray-400">
        Place not found
      </div>
    )
  }

  const timeSlot = (() => {
    const baseHour = 9 + index * 2
    const hour = baseHour > 12 ? baseHour - 12 : baseHour
    const ampm = baseHour >= 12 ? "PM" : "AM"
    return `${hour}:00 ${ampm}`
  })()

  return (
    <div className="group rounded-lg p-3 transition-colors hover:bg-gray-50">
      <div className="flex items-start gap-2">
        {/* Time badge */}
        <span className="shrink-0 rounded-full bg-gray-100 px-2 py-1 font-mono text-xs">
          {timeSlot}
        </span>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{place.name}</p>
          <div className="mt-0.5 flex items-center gap-2">
            <CategoryBadge
              category={place.category}
              className="text-[10px] px-1.5 py-0.5"
            />
            <span className="text-xs text-gray-500">{place.estimatedDuration}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 flex-col items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Move up"
            disabled={index === 0}
            onClick={() => reorderPlaces(dayNumber, index, index - 1)}
            className="text-gray-400 hover:text-gray-600"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Move down"
            disabled={index === totalItems - 1}
            onClick={() => reorderPlaces(dayNumber, index, index + 1)}
            className="text-gray-400 hover:text-gray-600"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Remove from day"
            onClick={() => removePlaceFromDay(placeId, dayNumber)}
            className="text-gray-400 hover:text-red-500"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
