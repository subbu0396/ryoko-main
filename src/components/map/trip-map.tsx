"use client"

import { useMemo } from "react"
import {
  Map,
  MapControls,
  MapRoute,
} from "@/components/ui/map"
import { useMapState } from "@/hooks/use-map-state"
import { MapPin } from "@/components/map/map-pin"
import { MapFilters } from "@/components/map/map-filters"
import { MapLegend } from "@/components/map/map-legend"
import { OfflineSnapshotButton } from "@/components/map/offline-snapshot-button"
import { PlaceDetailPanel } from "@/components/map/place-detail-panel"
import { RoutePreview } from "@/components/map/route-preview"
import { MapPin as MapPinIcon } from "lucide-react"
import { EmptyState } from "@/components/shared/empty-state"
import type { PlaceCard, DaySlot } from "@/types"

interface TripMapProps {
  places: PlaceCard[]
  daySlots: DaySlot[]
}

export function TripMap({ places, daySlots }: TripMapProps) {
  const {
    selectedPinId,
    activeDayFilter,
    categoryFilters,
    verifiedOnly,
    selectPin,
  } = useMapState()

  // Filter places based on active filters
  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      if (!place.coordinates) return false
      if (!categoryFilters[place.category]) return false
      if (verifiedOnly && place.verificationStatus !== "verified") return false
      if (activeDayFilter !== null) {
        const daySlot = daySlots.find((d) => d.dayNumber === activeDayFilter)
        if (daySlot && !daySlot.placeIds.includes(place.id)) return false
      }
      return true
    })
  }, [places, categoryFilters, verifiedOnly, activeDayFilter, daySlots])

  // Get day number for each place
  const placeDayMap = useMemo(() => {
    const map: Record<string, number> = {}
    daySlots.forEach((slot) => {
      slot.placeIds.forEach((placeId) => {
        map[placeId] = slot.dayNumber
      })
    })
    return map
  }, [daySlots])

  // Calculate map center from places with coordinates
  const mapCenter = useMemo<[number, number]>(() => {
    const withCoords = places.filter((p) => p.coordinates)
    if (withCoords.length === 0) return [115.1889, -8.4095] // default Bali
    const lngs = withCoords.map((p) => p.coordinates!.lng)
    const lats = withCoords.map((p) => p.coordinates!.lat)
    return [
      lngs.reduce((a, b) => a + b, 0) / lngs.length,
      lats.reduce((a, b) => a + b, 0) / lats.length,
    ]
  }, [places])

  // Calculate zoom based on coordinate spread
  const mapZoom = useMemo(() => {
    const withCoords = places.filter((p) => p.coordinates)
    if (withCoords.length <= 1) return 13
    const lngs = withCoords.map((p) => p.coordinates!.lng)
    const lats = withCoords.map((p) => p.coordinates!.lat)
    const lngSpread = Math.max(...lngs) - Math.min(...lngs)
    const latSpread = Math.max(...lats) - Math.min(...lats)
    const spread = Math.max(lngSpread, latSpread)
    if (spread > 5) return 7
    if (spread > 2) return 9
    if (spread > 0.5) return 11
    if (spread > 0.1) return 13
    return 14
  }, [places])

  // Get places for the active day route
  const dayRoutePlaces = useMemo(() => {
    if (activeDayFilter === null) return []
    const daySlot = daySlots.find((d) => d.dayNumber === activeDayFilter)
    if (!daySlot) return []
    return daySlot.placeIds
      .map((id) => places.find((p) => p.id === id))
      .filter((p): p is PlaceCard => p !== undefined && p.coordinates !== undefined)
  }, [activeDayFilter, daySlots, places])

  // Route coordinates for MapRoute [lng, lat]
  const routeCoordinates = useMemo(() => {
    return dayRoutePlaces
      .filter((p) => p.coordinates)
      .map((p) => [p.coordinates!.lng, p.coordinates!.lat] as [number, number])
  }, [dayRoutePlaces])

  const isRouteActive = activeDayFilter !== null && dayRoutePlaces.length >= 2

  const selectedPlace = selectedPinId
    ? places.find((p) => p.id === selectedPinId) ?? null
    : null

  return (
    <div className="relative h-[calc(100vh-8rem)] overflow-hidden rounded-xl border">
      <Map
        center={mapCenter}
        zoom={mapZoom}
        theme="light"
        className="h-full w-full"
      >
        <MapControls
          position="bottom-right"
          showZoom
          showCompass
          showFullscreen
        />

        {/* Route line for active day */}
        {activeDayFilter !== null && routeCoordinates.length >= 2 && (
          <MapRoute
            coordinates={routeCoordinates}
            color="var(--brand-accent)"
            width={4}
            opacity={0.8}
            dashArray={[2, 1]}
          />
        )}

        {/* Place markers */}
        {filteredPlaces.map((place) => (
          <MapPin
            key={place.id}
            place={place}
            dayNumber={placeDayMap[place.id]}
            isSelected={selectedPinId === place.id}
            onSelect={selectPin}
          />
        ))}
      </Map>

      {/* Empty state overlay */}
      {filteredPlaces.length === 0 && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <EmptyState
            icon={<MapPinIcon className="h-12 w-12" />}
            title="No places to show"
            description="Import some reels or add places to this trip to see them on the map."
          />
        </div>
      )}

      {/* Floating overlay panels */}
      <MapFilters daySlots={daySlots} />
      <MapLegend routeActive={isRouteActive} />
      <OfflineSnapshotButton routeActive={isRouteActive} />

      {/* Route summary bar */}
      {activeDayFilter !== null && dayRoutePlaces.length >= 2 && (
        <RoutePreview places={dayRoutePlaces} dayNumber={activeDayFilter} />
      )}

      {/* Detail panel */}
      <PlaceDetailPanel place={selectedPlace} daySlots={daySlots} />
    </div>
  )
}
