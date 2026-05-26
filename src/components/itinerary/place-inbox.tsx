"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { usePlaceStore } from "@/stores/place-store"
import { useItineraryStore } from "@/stores/itinerary-store"
import { CategoryBadge } from "@/components/shared/category-badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

export function PlaceInbox() {
  const placeCards = usePlaceStore((s) => s.placeCards)
  const daySlots = useItineraryStore((s) => s.daySlots)
  const assignPlaceToDay = useItineraryStore((s) => s.assignPlaceToDay)
  const [search, setSearch] = useState("")

  // Find places not assigned to any day
  const assignedIds = new Set(daySlots.flatMap((d) => d.placeIds))
  const unassignedPlaces = placeCards.filter(
    (p) => !assignedIds.has(p.id) && p.verificationStatus !== "rejected"
  )

  const filteredPlaces = unassignedPlaces.filter((p) => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    )
  })

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Place Inbox</h3>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-100 px-1.5 text-xs font-medium text-gray-600">
          {unassignedPlaces.length}
        </span>
      </div>

      <div className="relative mb-3">
        <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Search places..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-8 text-xs"
          aria-label="Search places in inbox"
        />
      </div>

      <div className="max-h-[400px] space-y-2 overflow-y-auto">
        {filteredPlaces.length === 0 ? (
          <p className="py-6 text-center text-xs text-gray-400">
            {unassignedPlaces.length === 0
              ? "All places have been assigned!"
              : "No matching places found."}
          </p>
        ) : (
          filteredPlaces.map((place) => (
            <div
              key={place.id}
              className="rounded-lg border border-gray-100 p-3 transition-colors hover:bg-gray-50"
            >
              <p className="text-sm font-medium">{place.name}</p>
              <div className="mt-1 flex items-center gap-2">
                <CategoryBadge category={place.category} className="text-[10px] px-1.5 py-0.5" />
                <span className="text-[10px] text-gray-400">
                  {place.estimatedDuration}
                </span>
              </div>
              {daySlots.length > 0 && (
                <div className="mt-2">
                  <Select
                    onValueChange={(val) =>
                      assignPlaceToDay(place.id, Number(val))
                    }
                  >
                    <SelectTrigger size="sm" className="h-6 w-full text-[10px]">
                      <SelectValue placeholder="Assign to day..." />
                    </SelectTrigger>
                    <SelectContent>
                      {daySlots.map((d) => (
                        <SelectItem key={d.dayNumber} value={String(d.dayNumber)}>
                          Day {d.dayNumber} &mdash; {d.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
