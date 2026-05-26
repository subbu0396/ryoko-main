"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface SkeletonGuideProps {
  className?: string
}

function SkeletonPlaceCard() {
  return (
    <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
      <Skeleton className="h-28 w-28 shrink-0 rounded-lg" />
      <div className="flex flex-1 flex-col justify-center gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  )
}

export function SkeletonGuide({ className }: SkeletonGuideProps) {
  return (
    <div
      className={cn("w-full space-y-6", className)}
      aria-label="Loading travel guide"
      role="status"
    >
      {/* Cover image */}
      <Skeleton className="h-48 w-full rounded-xl" />

      {/* Title bar */}
      <div className="space-y-3 px-1">
        <Skeleton className="h-8 w-64" />

        {/* Meta badges */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>

      {/* Summary */}
      <div className="space-y-2 px-1">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>

      {/* Tab bar */}
      <Skeleton className="h-10 w-full rounded-lg" />

      {/* Place card skeletons */}
      <div className="space-y-4">
        <SkeletonPlaceCard />
        <SkeletonPlaceCard />
        <SkeletonPlaceCard />
      </div>
    </div>
  )
}
