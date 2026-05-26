"use client"

import { useState } from "react"
import { Plus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { DaySlot } from "@/types"
import { useItineraryStore } from "@/stores/itinerary-store"
import { usePlaceStore } from "@/stores/place-store"
import { ItineraryItemCard } from "@/components/itinerary/itinerary-item-card"
import { TransportIndicator } from "@/components/itinerary/transport-indicator"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

interface DayColumnProps {
  slot: DaySlot
}

export function DayColumn({ slot }: DayColumnProps) {
  const updateDayTitle = useItineraryStore((s) => s.updateDayTitle)
  const assignPlaceToDay = useItineraryStore((s) => s.assignPlaceToDay)
  const daySlots = useItineraryStore((s) => s.daySlots)
  const placeCards = usePlaceStore((s) => s.placeCards)

  const [editingTitle, setEditingTitle] = useState(false)
  const [titleDraft, setTitleDraft] = useState(slot.title)
  const [showAddPlace, setShowAddPlace] = useState(false)

  // Unassigned places for the add-place select
  const assignedIds = new Set(daySlots.flatMap((d) => d.placeIds))
  const unassignedPlaces = placeCards.filter(
    (p) => !assignedIds.has(p.id) && p.verificationStatus !== "rejected"
  )

  const handleTitleSave = () => {
    if (titleDraft.trim()) {
      updateDayTitle(slot.dayNumber, titleDraft.trim())
    } else {
      setTitleDraft(slot.title)
    }
    setEditingTitle(false)
  }

  const formattedDate = (() => {
    const d = new Date(slot.date + "T00:00:00")
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  })()

  return (
    <div className="min-w-[300px] rounded-xl border border-gray-100 bg-white p-4">
      {/* Header */}
      <div className="mb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-brand-accent">
            Day {slot.dayNumber}
          </span>
          <span className="text-xs text-gray-400">{slot.placeIds.length} items</span>
        </div>
        {editingTitle ? (
          <div className="mt-1 flex items-center gap-1">
            <Input
              type="text"
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTitleSave()
                if (e.key === "Escape") {
                  setTitleDraft(slot.title)
                  setEditingTitle(false)
                }
              }}
              className="flex-1 px-2 py-1 text-sm font-semibold"
              autoFocus
            />
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Save title"
              onClick={handleTitleSave}
              className="text-gray-400 hover:text-gray-600"
            >
              <Check className="h-3.5 w-3.5" />
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            aria-label="Edit day title"
            onClick={() => {
              setTitleDraft(slot.title)
              setEditingTitle(true)
            }}
            className="mt-1 h-auto p-0 text-left text-sm font-semibold hover:text-brand-accent"
          >
            {slot.title}
          </Button>
        )}
        <p className="text-xs text-gray-400">{formattedDate}</p>
      </div>

      {/* Items list */}
      <div className="space-y-0">
        {slot.placeIds.map((placeId, index) => (
          <div key={placeId}>
            <ItineraryItemCard
              placeId={placeId}
              dayNumber={slot.dayNumber}
              index={index}
              totalItems={slot.placeIds.length}
            />
            {index < slot.placeIds.length - 1 && (
              <TransportIndicator
                fromPlaceId={placeId}
                toPlaceId={slot.placeIds[index + 1]}
              />
            )}
          </div>
        ))}
      </div>

      {/* Add place */}
      {showAddPlace && unassignedPlaces.length > 0 ? (
        <div className="mt-3">
          <Select
            onValueChange={(val) => {
              assignPlaceToDay(val as string, slot.dayNumber)
              setShowAddPlace(false)
            }}
          >
            <SelectTrigger size="sm" className="w-full text-xs">
              <SelectValue placeholder="Select a place..." />
            </SelectTrigger>
            <SelectContent>
              {unassignedPlaces.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAddPlace(true)}
          className="mt-3 w-full rounded-lg border border-dashed border-gray-200 text-xs text-gray-400 transition-colors hover:border-gray-300 hover:text-gray-500"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Place
        </Button>
      )}
    </div>
  )
}
