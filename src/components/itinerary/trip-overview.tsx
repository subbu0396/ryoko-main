"use client"

import { Calendar, MapPin, DollarSign, Clock, Gauge } from "lucide-react"
import { useTripStore } from "@/stores/trip-store"
import { useItineraryStore } from "@/stores/itinerary-store"
import { usePlaceStore } from "@/stores/place-store"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"

const paceLabels: Record<string, string> = {
  relaxed: "Relaxed",
  normal: "Normal",
  packed: "Packed",
}

function estimateCost(priceLevel: string): number {
  switch (priceLevel) {
    case "$":
      return 10
    case "$$":
      return 25
    case "$$$":
      return 50
    case "$$$$":
      return 100
    default:
      return 20
  }
}

export function TripOverview() {
  const activeTrip = useTripStore((s) => s.activeTrip)
  const daySlots = useItineraryStore((s) => s.daySlots)
  const placeCards = usePlaceStore((s) => s.placeCards)

  if (!activeTrip) return null

  const totalPlaces = daySlots.reduce((sum, d) => sum + d.placeIds.length, 0)
  const totalDays = daySlots.length

  // Calculate cost estimate
  const allPlaceIds = daySlots.flatMap((d) => d.placeIds)
  const totalCost = allPlaceIds.reduce((sum, pid) => {
    const place = placeCards.find((p) => p.id === pid)
    return sum + (place ? estimateCost(place.priceLevel) : 20)
  }, 0)

  const totalTravelTime = daySlots.reduce((sum, d) => {
    if (d.totalTravelTime) {
      const match = d.totalTravelTime.match(/(\d+)\s*(?:hour|hr)/i)
      const hourMatch = match ? parseInt(match[1]) * 60 : 0
      const minMatch = d.totalTravelTime.match(/(\d+)\s*min/i)
      return sum + hourMatch + (minMatch ? parseInt(minMatch[1]) : 0)
    }
    return sum + d.placeIds.length * 15
  }, 0)

  return (
    <div className="mt-4 space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {[
          { icon: Calendar, label: "Days", value: String(totalDays) },
          { icon: MapPin, label: "Places", value: String(totalPlaces) },
          {
            icon: DollarSign,
            label: "Est. Cost",
            value: `$${totalCost}`,
          },
          {
            icon: Clock,
            label: "Travel Time",
            value: `${totalTravelTime} min`,
          },
          {
            icon: Gauge,
            label: "Pace",
            value: paceLabels[activeTrip.pacePreference] ?? "Normal",
          },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-100 bg-white p-4 text-center"
            >
              <Icon className="mx-auto mb-1 h-5 w-5 text-gray-400" />
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Day-by-day summary */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Day-by-Day Summary</h3>
        <div className="space-y-2">
          {daySlots.map((slot) => {
            const dayCost = slot.placeIds.reduce((sum, pid) => {
              const place = placeCards.find((p) => p.id === pid)
              return sum + (place ? estimateCost(place.priceLevel) : 20)
            }, 0)
            return (
              <div
                key={slot.dayNumber}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-white px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">
                    Day {slot.dayNumber}: {slot.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {slot.placeIds.length} place{slot.placeIds.length !== 1 ? "s" : ""}
                    {slot.totalDuration ? ` - ${slot.totalDuration}` : ""}
                  </p>
                </div>
                <span className="text-sm font-medium text-gray-600">${dayCost}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Cost estimate table */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Cost Breakdown</h3>
        <div className="overflow-hidden rounded-lg border border-gray-100">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="px-4 py-2 text-left font-medium text-gray-500">Day</TableHead>
                <TableHead className="px-4 py-2 text-left font-medium text-gray-500">Places</TableHead>
                <TableHead className="px-4 py-2 text-right font-medium text-gray-500">Est. Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {daySlots.map((slot) => {
                const dayCost = slot.placeIds.reduce((sum, pid) => {
                  const place = placeCards.find((p) => p.id === pid)
                  return sum + (place ? estimateCost(place.priceLevel) : 20)
                }, 0)
                return (
                  <TableRow key={slot.dayNumber} className="border-t border-gray-50">
                    <TableCell className="px-4 py-2">{slot.title}</TableCell>
                    <TableCell className="px-4 py-2">{slot.placeIds.length}</TableCell>
                    <TableCell className="px-4 py-2 text-right">${dayCost}</TableCell>
                  </TableRow>
                )
              })}
              <TableRow className="border-t border-gray-200 bg-gray-50 font-semibold">
                <TableCell className="px-4 py-2">Total</TableCell>
                <TableCell className="px-4 py-2">{totalPlaces}</TableCell>
                <TableCell className="px-4 py-2 text-right">${totalCost}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
