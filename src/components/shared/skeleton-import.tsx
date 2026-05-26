"use client"
import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonImport() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading import page">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-64" />
      </div>
      <Skeleton className="h-10 w-64 rounded-lg" />
      {/* Reel input card */}
      <div className="mx-auto max-w-2xl rounded-2xl border border-gray-100 p-8 space-y-5">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-full" />
      </div>
    </div>
  )
}
