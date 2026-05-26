"use client"
import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonSharePage() {
  return (
    <div className="space-y-6 py-6" role="status" aria-label="Loading sharing page">
      {/* Back link + title */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-6 w-48" />
      </div>
      {/* Tab bar */}
      <Skeleton className="h-10 w-64 rounded-lg" />
      {/* Share link panel */}
      <div className="rounded-xl border border-gray-100 p-6 space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-10 w-full rounded-lg" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
        </div>
      </div>
      {/* Collaborator list skeleton */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 py-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-40" />
            </div>
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
