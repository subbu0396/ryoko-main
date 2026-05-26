"use client"

import { useState, useEffect } from "react"
import { Clock, X } from "lucide-react"
import { PlaceImage } from "@/components/shared/place-image"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { CategoryBadge } from "@/components/shared/category-badge"
import { RatingStars } from "@/components/shared/rating-stars"
import { PriceLevelIndicator } from "@/components/shared/price-level"
import { ConfidenceIndicator } from "@/components/import/confidence-indicator"
import { useItineraryStore } from "@/stores/itinerary-store"
import { usePlaceStore } from "@/stores/place-store"
import { useMapState } from "@/hooks/use-map-state"
import type { PlaceCard, DaySlot } from "@/types"

interface PlaceDetailPanelProps {
  place: PlaceCard | null
  daySlots: DaySlot[]
}

export function PlaceDetailPanel({ place, daySlots }: PlaceDetailPanelProps) {
  const { selectedPinId, selectPin } = useMapState()
  const assignPlaceToDay = useItineraryStore((s) => s.assignPlaceToDay)
  const deletePlaceCard = usePlaceStore((s) => s.deletePlaceCard)
  const updatePlaceCard = usePlaceStore((s) => s.updatePlaceCard)
  const [note, setNote] = useState(place?.notes ?? "")
  const [selectedDay, setSelectedDay] = useState<string>("")

  useEffect(() => {
    setNote(place?.notes ?? "")
  }, [place?.id])

  const isOpen = selectedPinId !== null && place !== null

  function handleAssign(value: string) {
    setSelectedDay(value)
    if (place && value) {
      assignPlaceToDay(place.id, Number(value))
    }
  }

  function handleSaveNote() {
    if (place && note.trim()) {
      updatePlaceCard(place.id, { notes: note.trim() })
    }
  }

  function handleRemove() {
    if (place) {
      deletePlaceCard(place.id)
      selectPin(null)
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && selectPin(null)}>
      <SheetContent side="right" className="overflow-y-auto">
        {place && (
          <>
            <SheetHeader>
              <SheetTitle>{place.name}</SheetTitle>
              <SheetDescription>{place.address ?? place.description.slice(0, 60)}</SheetDescription>
            </SheetHeader>

            <div className="space-y-4 px-4 pb-6">
              {/* Place image or map tile */}
              <div className="relative h-40 overflow-hidden rounded-xl bg-gray-100">
                <PlaceImage
                  imageUrl={place.imageUrl}
                  name={place.name}
                  coordinates={place.coordinates}
                  sizes="400px"
                />
              </div>

              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={place.category} />
                <RatingStars rating={place.rating} />
                <PriceLevelIndicator level={place.priceLevel} />
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600">{place.description}</p>

              {/* Opening hours */}
              {place.openingHours && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="h-4 w-4" />
                  <span>{place.openingHours}</span>
                </div>
              )}

              {/* Tags */}
              {place.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {place.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Confidence */}
              <ConfidenceIndicator score={place.confidenceScore} />

              <Separator />

              {/* Assign to day */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Assign to Day
                </label>
                <Select value={selectedDay} onValueChange={handleAssign}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a day" />
                  </SelectTrigger>
                  <SelectContent>
                    {daySlots.map((slot) => (
                      <SelectItem key={slot.dayNumber} value={String(slot.dayNumber)}>
                        Day {slot.dayNumber} - {slot.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Add note */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Add Note
                </label>
                <Textarea
                  placeholder="Add personal notes about this place..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                />
                <Button size="sm" onClick={handleSaveNote} disabled={!note.trim()}>
                  Save Note
                </Button>
              </div>

              <Separator />

              {/* Remove button */}
              <Button
                variant="outline"
                className="w-full border-red-200 text-red-600 hover:bg-red-50"
                onClick={handleRemove}
              >
                Remove from Trip
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
