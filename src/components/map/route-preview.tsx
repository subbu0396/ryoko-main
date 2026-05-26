"use client"

import { useState, useMemo } from "react"
import { Footprints, Car } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { PlaceCard } from "@/types"
import { generateRoutePreview } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface RoutePreviewProps {
  places: PlaceCard[]
  dayNumber: number
}

export function RoutePreview({ places, dayNumber }: RoutePreviewProps) {
  const [transportMode, setTransportMode] = useState<"walk" | "drive">("walk")

  const routeData = useMemo(() => {
    if (places.length < 2) return null
    return generateRoutePreview(places)
  }, [places])

  if (!routeData || places.length < 2) return null

  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 border-t bg-white/90 p-4 backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs text-gray-500">Day {dayNumber} Route</p>
            <p className="text-sm font-semibold text-gray-800">
              {routeData.stops.length} stops
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Distance</p>
            <p className="text-sm font-semibold text-gray-800">
              {routeData.totalDistance}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Travel Time</p>
            <p className="text-sm font-semibold text-gray-800">
              {routeData.totalTravelTime}
            </p>
          </div>
        </div>

        <div className="flex gap-1 rounded-lg border bg-white p-0.5">
          <Button
            variant={transportMode === "walk" ? "default" : "ghost"}
            size="xs"
            onClick={() => setTransportMode("walk")}
          >
            <Footprints className="h-3.5 w-3.5" />
            Walk
          </Button>
          <Button
            variant={transportMode === "drive" ? "default" : "ghost"}
            size="xs"
            onClick={() => setTransportMode("drive")}
          >
            <Car className="h-3.5 w-3.5" />
            Drive
          </Button>
        </div>
      </div>
    </div>
  )
}
