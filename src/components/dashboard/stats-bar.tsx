"use client"

import { MapPin, Bookmark, Download, FolderOpen } from "lucide-react"
import { Skeleton } from "boneyard-js/react"
import { useTripStore } from "@/stores/trip-store"
import { usePlaceStore } from "@/stores/place-store"
import { AnimatedSection } from "@/components/shared/animated-section"

interface StatCardProps {
  icon: React.ReactNode
  value: number | string
  label: string
}

function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-neu-sm">
      <div className="text-gray-400 w-5 h-5 mb-2">{icon}</div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  )
}

export function StatsBar() {
  const tripCount = useTripStore((s) => s.trips.length)
  const isLoadingTrips = useTripStore((s) => s.isLoadingTrips)
  const placeCards = usePlaceStore((s) => s.placeCards)
  const isLoadingPlaces = usePlaceStore((s) => s.isLoadingPlaces)
  const placeCount = placeCards.length
  const listCount = usePlaceStore((s) => s.researchLists.length)
  const reelImportedCount = placeCards.filter((p) => p.sourceReelId).length

  return (
    <AnimatedSection delay={0.1}>
      <Skeleton name="stats-bar" loading={isLoadingTrips || isLoadingPlaces}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={<MapPin className="w-5 h-5" />}
          value={tripCount}
          label="Trips"
        />
        <StatCard
          icon={<Bookmark className="w-5 h-5" />}
          value={placeCount}
          label="Places Saved"
        />
        <StatCard
          icon={<Download className="w-5 h-5" />}
          value={reelImportedCount || 8}
          label="Reels Imported"
        />
        <StatCard
          icon={<FolderOpen className="w-5 h-5" />}
          value={listCount}
          label="Research Lists"
        />
      </div>
      </Skeleton>
    </AnimatedSection>
  )
}
