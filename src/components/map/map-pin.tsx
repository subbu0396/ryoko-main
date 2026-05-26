"use client"

import { PLACE_CATEGORIES } from "@/lib/constants"
import type { PlaceCard } from "@/types"
import {
  MapMarker,
  MarkerContent,
  MarkerTooltip,
  MarkerPopup,
} from "@/components/ui/map"
import { CategoryBadge } from "@/components/shared/category-badge"
import { RatingStars } from "@/components/shared/rating-stars"
import { PriceLevelIndicator } from "@/components/shared/price-level"
import { cn } from "@/lib/utils"

interface MapPinProps {
  place: PlaceCard
  dayNumber?: number
  isSelected: boolean
  onSelect: (id: string) => void
}

export function MapPin({ place, dayNumber, isSelected, onSelect }: MapPinProps) {
  const categoryConfig = PLACE_CATEGORIES.find((c) => c.value === place.category)
  const bgColor = categoryConfig?.iconColor ?? "#6B7280"

  if (!place.coordinates) return null

  return (
    <MapMarker
      longitude={place.coordinates.lng}
      latitude={place.coordinates.lat}
      onClick={() => onSelect(place.id)}
    >
      <MarkerContent>
        <div
          className={cn(
            "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white shadow-lg transition-all hover:scale-110",
            isSelected && "ring-3 ring-brand-accent ring-offset-2 scale-110"
          )}
          style={{ backgroundColor: bgColor }}
          role="button"
          aria-label={`${place.name}, ${place.category}`}
        >
          {dayNumber != null ? (
            <span className="text-xs font-bold">{dayNumber}</span>
          ) : (
            <span className="text-xs font-bold">
              {place.category.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
      </MarkerContent>

      <MarkerTooltip>{place.name}</MarkerTooltip>

      <MarkerPopup className="w-64 p-0">
        <div className="p-3 space-y-2">
          <h3 className="font-semibold text-sm">{place.name}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <CategoryBadge category={place.category} />
            <RatingStars rating={place.rating} size="sm" />
            <PriceLevelIndicator level={place.priceLevel} />
          </div>
          <p className="text-xs text-gray-500 line-clamp-2">{place.description}</p>
          {place.estimatedDuration && (
            <p className="text-xs text-gray-400">Duration: {place.estimatedDuration}</p>
          )}
        </div>
      </MarkerPopup>
    </MapMarker>
  )
}
