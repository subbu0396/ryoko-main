"use client"
import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonPlaces() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading places">
      <div className="space-y-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-4 w-52" />
      </div>
      <Skeleton className="h-10 w-56 rounded-lg" />
      {/* Filters bar */}
      <Skeleton className="h-14 w-full rounded-xl" />
      {/* Place cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex gap-4 rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-28 w-28 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-32" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
