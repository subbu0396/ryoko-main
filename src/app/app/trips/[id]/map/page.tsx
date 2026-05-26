"use client"

import { useEffect, useMemo } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Map, AlertTriangle } from "lucide-react"
import { Skeleton } from "boneyard-js/react"
import { useTripStore } from "@/stores/trip-store"
import { usePlaceStore } from "@/stores/place-store"
import { useItineraryStore } from "@/stores/itinerary-store"
import { EmptyState } from "@/components/shared/empty-state"
import { TripMap } from "@/components/map/trip-map"

export default function TripMapPage() {
  const params = useParams()
  const tripId = params.id as string

  const trips = useTripStore((s) => s.trips)
  const isLoadingTrips = useTripStore((s) => s.isLoadingTrips)
  const tripsError = useTripStore((s) => s.tripsError)
  const loadTrips = useTripStore((s) => s.loadTrips)
  const placeCards = usePlaceStore((s) => s.placeCards)
  const loadPlaces = usePlaceStore((s) => s.loadPlaces)
  const daySlots = useItineraryStore((s) => s.daySlots)
  const loadDaySlots = useItineraryStore((s) => s.loadDaySlots)

  useEffect(() => {
    if (trips.length === 0 && !isLoadingTrips) void loadTrips()
  }, [trips.length, isLoadingTrips, loadTrips])

  useEffect(() => {
    if (placeCards.length === 0) void loadPlaces()
  }, [placeCards.length, loadPlaces])

  useEffect(() => {
    if (tripId) void loadDaySlots(tripId)
  }, [tripId, loadDaySlots])

  const trip = useMemo(() => trips.find((t) => t.id === tripId), [trips, tripId])

  const tripPlaces = useMemo(() => {
    if (!trip) return []
    return placeCards.filter(
      (p) => p.tripId === tripId || p.guideId === trip.guideId
    )
  }, [placeCards, tripId, trip])

  return (
    <Skeleton name="trip-map" loading={isLoadingTrips}>
      {tripsError ? (
        <EmptyState
          icon={<AlertTriangle />}
          title="Couldn't load trip"
          description={tripsError}
          action={{ label: "Retry", onClick: () => void loadTrips() }}
        />
      ) : !trip ? (
        <EmptyState
          icon={<Map />}
          title="Trip not found"
          description="The trip you are looking for does not exist or has been removed."
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Link
              href={`/app/trips/${tripId}`}
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Itinerary
            </Link>
            <span className="text-sm text-gray-300">|</span>
            <h1 className="text-lg font-semibold">{trip.name} - Map</h1>
          </div>

          <TripMap places={tripPlaces} daySlots={daySlots} />
        </div>
      )}
    </Skeleton>
  )
}
