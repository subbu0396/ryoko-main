"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Clock } from "lucide-react"
import { PlaceImage } from "@/components/shared/place-image"
import { AnimatedSection } from "@/components/shared/animated-section"
import { PlatformBadge } from "@/components/shared/platform-badge"
import { CategoryBadge } from "@/components/shared/category-badge"
import { RatingStars } from "@/components/shared/rating-stars"
import { PriceLevelIndicator } from "@/components/shared/price-level"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useReelProcessor } from "@/hooks/use-reel-processor"
import { usePlaceStore } from "@/stores/place-store"
import { useTripStore } from "@/stores/trip-store"
import { useUserStore } from "@/stores/user-store"
import type { Trip } from "@/types"

export function ExtractionResult() {
  const { result, resetQuickConvert } = useReelProcessor()
  const trips = useTripStore((s) => s.trips)
  const addPlaceCard = usePlaceStore((s) => s.addPlaceCard)
  const isAuthenticated = useUserStore((s) => s.isAuthenticated)

  const [saving, setSaving] = useState(false)
  const [savedTo, setSavedTo] = useState<Trip | "inbox" | null>(null)
  const [pickingTrip, setPickingTrip] = useState(false)

  const mostRecent = useMemo<Trip | null>(() => {
    if (trips.length === 0) return null
    return [...trips].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )[0]
  }, [trips])

  if (!result) return null

  async function saveTo(trip: Trip | null) {
    if (!result) return
    setSaving(true)
    try {
      await addPlaceCard({ ...result, tripId: trip?.id })
      setSavedTo(trip ?? "inbox")
      // Collapse back to input after a brief success beat
      setTimeout(() => {
        resetQuickConvert()
        setSavedTo(null)
        setSaving(false)
        setPickingTrip(false)
      }, 900)
    } catch {
      setSaving(false)
    }
  }

  // Saved state
  if (savedTo) {
    return (
      <AnimatedSection>
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 text-sm font-medium text-green-600">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {savedTo === "inbox" ? (
              <>Saved to your places</>
            ) : (
              <>Saved to {savedTo.name}</>
            )}
          </div>
          {savedTo === "inbox" && (
            <Link
              href="/app/trips/new"
              className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-900"
            >
              Create a trip to organize them
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
        </div>
      </AnimatedSection>
    )
  }

  const primaryLabel = mostRecent
    ? `Save to ${mostRecent.name}`
    : "Save to your places"

  return (
    <AnimatedSection>
      <div className="space-y-5">
        {/* Source info */}
        <div className="flex items-center gap-2">
          <PlatformBadge
            platform={
              result.sourceReelId?.includes("tiktok") ? "tiktok" : "instagram"
            }
          />
          <span className="text-sm text-gray-500">Extracted from reel</span>
        </div>

        {/* Place card display */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
          <div className="relative h-40 bg-gray-100">
            <PlaceImage
              imageUrl={result.imageUrl}
              name={result.name}
              coordinates={result.coordinates}
              sizes="(max-width: 640px) 100vw, 600px"
            />
          </div>
          <div className="p-4">
            <h3 className="text-lg font-semibold">{result.name}</h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <CategoryBadge category={result.category} />
              <RatingStars rating={result.rating} />
              <PriceLevelIndicator level={result.priceLevel} />
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-gray-600">
              {result.description}
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{result.estimatedDuration}</span>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="space-y-2">
          <Button
            type="button"
            className="w-full rounded-full py-3 h-auto text-base"
            onClick={() => saveTo(mostRecent)}
            disabled={saving}
          >
            {saving ? "Saving…" : primaryLabel}
          </Button>

          {/* Optional: save to a different trip */}
          {trips.length > 0 && (
            <div className="flex flex-col items-center gap-1">
              {!pickingTrip ? (
                <button
                  type="button"
                  onClick={() => setPickingTrip(true)}
                  className="text-xs text-gray-500 transition-colors hover:text-gray-900"
                >
                  Save to a different trip…
                </button>
              ) : (
                <div className="flex w-full items-center gap-2">
                  <Select
                    onValueChange={(tripId) => {
                      const trip = trips.find((t) => t.id === tripId) ?? null
                      void saveTo(trip)
                    }}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Pick a trip…" />
                    </SelectTrigger>
                    <SelectContent>
                      {trips.map((trip) => (
                        <SelectItem key={trip.id} value={trip.id}>
                          {trip.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setPickingTrip(false)}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Secondary reset */}
          <Button
            type="button"
            variant="link"
            className="w-full text-gray-500 hover:text-gray-900"
            onClick={resetQuickConvert}
          >
            Paste another?
          </Button>
        </div>

        {/* Soft sign-up nudge for guests */}
        {!isAuthenticated && (
          <p className="text-center text-xs text-gray-500">
            <Link
              href="/register"
              className="inline-flex items-center gap-1 underline-offset-2 hover:text-gray-900 hover:underline"
            >
              Sign up to keep your places across devices
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </p>
        )}
      </div>
    </AnimatedSection>
  )
}
