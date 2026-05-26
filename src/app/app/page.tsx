"use client"

import { useRouter } from "next/navigation"
import { MapPin, PlusCircle, AlertTriangle } from "lucide-react"
import { Skeleton } from "boneyard-js/react"
import { useTripStore } from "@/stores/trip-store"
import { MOCK_USER } from "@/lib/constants"
import { AnimatedSection } from "@/components/shared/animated-section"
import { EmptyState } from "@/components/shared/empty-state"
import { SkeletonDashboard } from "@/components/shared/skeleton-dashboard"
import { StatsBar } from "@/components/dashboard/stats-bar"
import { TripCard } from "@/components/dashboard/trip-card"
import { QuickActionCard } from "@/components/dashboard/quick-action-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { ReelInputCard } from "@/components/import/reel-input-card"

export default function DashboardPage() {
  const router = useRouter()
  const trips = useTripStore((s) => s.trips)
  const isLoadingTrips = useTripStore((s) => s.isLoadingTrips)
  const tripsError = useTripStore((s) => s.tripsError)
  const loadTrips = useTripStore((s) => s.loadTrips)

  return (
    <div className="space-y-8">
      {/* Reel input — the dashboard starts with the core action */}
      <AnimatedSection>
        <ReelInputCard variant="card" />
      </AnimatedSection>

      {/* Welcome heading */}
      <AnimatedSection delay={0.1}>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Welcome back, {MOCK_USER.name}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Here is an overview of your travel plans.
          </p>
        </div>
      </AnimatedSection>

      {/* Stats bar */}
      <StatsBar />

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Trip cards (2/3 width) */}
        <div className="lg:col-span-2">
          <AnimatedSection delay={0.2}>
            <h2 className="font-semibold text-gray-900 mb-4">Your Trips</h2>
          </AnimatedSection>

          <Skeleton name="dashboard-trips" loading={isLoadingTrips} fallback={<SkeletonDashboard />}>
            {tripsError ? (
              <EmptyState
                icon={<AlertTriangle />}
                title="Couldn't load trips"
                description={tripsError}
                action={{ label: "Retry", onClick: () => void loadTrips() }}
              />
            ) : trips.length === 0 ? (
              <EmptyState
                icon={<MapPin />}
                title="No trips yet"
                description="Paste a reel URL above or create your first trip to get started planning your next adventure."
                action={{
                  label: "Create Trip",
                  onClick: () => router.push("/app/trips/new"),
                }}
              />
            ) : (
              <AnimatedSection delay={0.25}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {trips.map((trip) => (
                    <TripCard key={trip.id} trip={trip} />
                  ))}
                </div>
              </AnimatedSection>
            )}
          </Skeleton>
        </div>

        {/* Right: Quick actions + Activity feed (1/3 width) */}
        <div className="space-y-6">
          <AnimatedSection delay={0.3}>
            <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <QuickActionCard
                icon={<PlusCircle className="w-5 h-5" />}
                title="New Trip"
                description="Start planning a new adventure"
                href="/app/trips/new"
              />
              <QuickActionCard
                icon={<MapPin className="w-5 h-5" />}
                title="Browse Places"
                description="View all saved place cards"
                href="/app/places"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <ActivityFeed />
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
