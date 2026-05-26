"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { useItineraryStore } from "@/stores/itinerary-store"
import { usePlaceStore } from "@/stores/place-store"
import type { Trip } from "@/types"

interface CalendarPreviewProps {
  trip: Trip
}

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export function CalendarPreview({ trip }: CalendarPreviewProps) {
  const daySlots = useItineraryStore((s) => s.daySlots)
  const places = usePlaceStore((s) => s.placeCards)

  function getPlaceName(id: string) {
    return places.find((p) => p.id === id)?.name ?? id
  }

  function handleAddToCalendar() {
    toast.success(`Calendar events created for ${trip.name}`)
  }

  // Build week grids covering the entire trip date range
  const startDate = new Date(trip.startDate + "T00:00:00")
  const endDate = new Date(trip.endDate + "T00:00:00")

  // Get the Monday of the week containing startDate
  const dayOfWeek = startDate.getDay() // 0=Sun
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const firstMonday = new Date(startDate)
  firstMonday.setDate(startDate.getDate() + mondayOffset)

  // Calculate how many weeks we need
  const lastSunday = new Date(endDate)
  const endDow = lastSunday.getDay()
  const sundayOffset = endDow === 0 ? 0 : 7 - endDow
  lastSunday.setDate(lastSunday.getDate() + sundayOffset)

  const totalDays = Math.round(
    (lastSunday.getTime() - firstMonday.getTime()) / (1000 * 60 * 60 * 24)
  ) + 1
  const totalWeeks = Math.ceil(totalDays / 7)

  // Build all days
  const allDays = Array.from({ length: totalWeeks * 7 }, (_, i) => {
    const d = new Date(firstMonday)
    d.setDate(firstMonday.getDate() + i)
    return d
  })

  // Map day slots by date string for lookup
  const slotsByDate = new Map<string, (typeof daySlots)[number]>()
  for (const slot of daySlots) {
    slotsByDate.set(slot.date, slot)
  }

  return (
    <div>
      <div className="rounded-xl bg-white p-6 shadow-neu-sm">
        <div className="grid grid-cols-7 gap-1">
          {DAY_NAMES.map((name) => (
            <div
              key={name}
              className="py-1 text-center text-xs font-medium text-gray-500"
            >
              {name}
            </div>
          ))}
          {allDays.map((date) => {
            const dateStr = date.toISOString().split("T")[0]
            const slot = slotsByDate.get(dateStr)
            const isInTrip =
              date >= startDate && date <= endDate

            return (
              <div
                key={dateStr}
                className={`min-h-[80px] rounded-lg border p-1.5 ${
                  isInTrip
                    ? "border-orange-200 bg-orange-50"
                    : "border-gray-100 bg-gray-50"
                }`}
              >
                <div className="text-[10px] font-medium text-gray-500">
                  {date.getDate()}
                </div>
                {slot && (
                  <div className="mt-0.5 space-y-0.5">
                    {slot.placeIds.slice(0, 3).map((pid) => (
                      <div
                        key={pid}
                        className="truncate rounded bg-brand-accent/10 px-1 text-[9px] text-brand-accent"
                      >
                        {getPlaceName(pid)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <Button
          onClick={handleAddToCalendar}
          className="rounded-full px-5"
        >
          Add to Calendar
        </Button>
      </div>
    </div>
  )
}
