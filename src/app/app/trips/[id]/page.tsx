"use client"

import { useEffect } from "react"
import { useParams } from "next/navigation"
import { Skeleton } from "boneyard-js/react"
import { useTripStore } from "@/stores/trip-store"
import { useItineraryStore } from "@/stores/itinerary-store"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { usePlaceStore } from "@/stores/place-store"
import Link from "next/link"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { SheetTrigger } from "@/components/ui/sheet"
import { ShareSheet } from "@/components/sharing/share-sheet"
import { ItineraryBuilder } from "@/components/itinerary/itinerary-builder"
import { TaskBoard } from "@/components/tasks/task-board"
import { TripOverview } from "@/components/itinerary/trip-overview"
import { EmptyState } from "@/components/shared/empty-state"
import { SkeletonTripDetail } from "@/components/shared/skeleton-trip-detail"
import { MapPin, Map, Share2, AlertTriangle } from "lucide-react"

export default function TripDetailPage() {
  const params = useParams<{ id: string }>()
  const tripId = params.id

  const trips = useTripStore((s) => s.trips)
  const activeTrip = useTripStore((s) => s.activeTrip)
  const isLoadingTrips = useTripStore((s) => s.isLoadingTrips)
  const tripsError = useTripStore((s) => s.tripsError)
  const loadTrips = useTripStore((s) => s.loadTrips)
  const setActiveTrip = useTripStore((s) => s.setActiveTrip)
  const loadDaySlots = useItineraryStore((s) => s.loadDaySlots)
  const daySlotsError = useItineraryStore((s) => s.daySlotsError)
  const loadCollaborationData = useCollaborationStore((s) => s.loadCollaborationData)
  const collaborationError = useCollaborationStore((s) => s.collaborationError)
  const loadPlaces = usePlaceStore((s) => s.loadPlaces)

  useEffect(() => {
    if (trips.length === 0 && !isLoadingTrips) {
      void loadTrips()
    }
  }, [trips.length, isLoadingTrips, loadTrips])

  useEffect(() => {
    if (tripId && trips.length > 0) {
      setActiveTrip(tripId)
      void loadDaySlots(tripId)
      void loadCollaborationData(tripId)
      void loadPlaces()
    }
  }, [tripId, trips.length, setActiveTrip, loadDaySlots, loadCollaborationData, loadPlaces])

  return (
    <Skeleton name="trip-detail" loading={isLoadingTrips} fallback={<SkeletonTripDetail />}>
      {tripsError ? (
        <div className="px-4 py-12">
          <EmptyState
            icon={<AlertTriangle />}
            title="Couldn't load trip"
            description={tripsError}
            action={{ label: "Retry", onClick: () => void loadTrips() }}
          />
        </div>
      ) : trips.length > 0 && !activeTrip ? (
        <div className="px-4 py-12">
          <EmptyState
            icon={<MapPin />}
            title="Trip not found"
            description="The trip you are looking for does not exist or has been removed."
          />
        </div>
      ) : !activeTrip ? null : (
        <div className="px-4 py-6">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{activeTrip.name}</h1>
              <p className="text-sm text-gray-500">{activeTrip.destination}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/app/trips/${tripId}/map`}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Map className="h-4 w-4" />
                Map
              </Link>
              <ShareSheet trip={activeTrip} tripId={tripId}>
                <SheetTrigger className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                  <Share2 className="h-4 w-4" />
                  Share
                </SheetTrigger>
              </ShareSheet>
            </div>
          </div>

          {daySlotsError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {daySlotsError}
            </div>
          )}

          {collaborationError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {collaborationError}
            </div>
          )}

          <Tabs defaultValue="itinerary">
            <TabsList>
              <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="overview">Overview</TabsTrigger>
            </TabsList>

            <TabsContent value="itinerary">
              <ItineraryBuilder />
            </TabsContent>
            <TabsContent value="tasks">
              <TaskBoard tripId={tripId} />
            </TabsContent>
            <TabsContent value="overview">
              <TripOverview />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </Skeleton>
  )
}
