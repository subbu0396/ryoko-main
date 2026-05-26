"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { useItineraryStore } from "@/stores/itinerary-store"
import { usePlaceStore } from "@/stores/place-store"
import type { Trip } from "@/types"

interface PdfPreviewProps {
  trip: Trip
}

export function PdfPreview({ trip }: PdfPreviewProps) {
  const daySlots = useItineraryStore((s) => s.daySlots)
  const places = usePlaceStore((s) => s.placeCards)

  function getPlaceName(id: string) {
    return places.find((p) => p.id === id)?.name ?? id
  }

  function handleDownload() {
    toast.success(`PDF downloaded: ${trip.name}.pdf`)
  }

  return (
    <div>
      <div className="mx-auto aspect-[8.5/11] max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h2 className="border-b pb-2 text-xl font-bold">{trip.name}</h2>
        <div className="mt-2 flex items-center gap-3 text-sm text-gray-500">
          <span>
            {new Date(trip.startDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}{" "}
            -{" "}
            {new Date(trip.endDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span>{trip.travelersCount} travelers</span>
        </div>

        <div className="mt-4 space-y-4">
          {daySlots.map((day) => (
            <div key={day.dayNumber}>
              <h3 className="text-sm font-semibold">
                Day {day.dayNumber}: {day.title}
              </h3>
              {day.placeIds.length > 0 ? (
                <ul className="mt-1 space-y-0.5">
                  {day.placeIds.map((pid) => (
                    <li key={pid} className="text-xs text-gray-600">
                      {getPlaceName(pid)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-xs text-gray-400">
                  No activities planned
                </p>
              )}
            </div>
          ))}
          {daySlots.length === 0 && (
            <p className="text-sm text-gray-400">No itinerary days yet.</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <Button
          onClick={handleDownload}
          className="rounded-full px-5"
        >
          Download PDF
        </Button>
      </div>
    </div>
  )
}
