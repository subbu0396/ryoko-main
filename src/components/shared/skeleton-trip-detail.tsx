"use client"
import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonTripDetail() {
  return (
    <div className="px-4 py-6 space-y-6" role="status" aria-label="Loading trip details">
      {/* Header: title + action buttons */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-20 rounded-full" />
          <Skeleton className="h-9 w-20 rounded-full" />
        </div>
      </div>
      {/* Tab bar */}
      <Skeleton className="h-10 w-72 rounded-lg" />
      {/* Itinerary builder area */}
      <div className="flex gap-4">
        {/* Place inbox sidebar */}
        <div className="w-80 space-y-3 shrink-0">
          <Skeleton className="h-8 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
        {/* Day columns */}
        <div className="flex gap-4 flex-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-w-[300px] rounded-xl border border-gray-100 p-4 space-y-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
