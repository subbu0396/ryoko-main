"use client"

import { CalendarDays, Users, Gauge } from "lucide-react"
import type { TripFormData } from "@/components/trips/trip-wizard"

interface TripStepReviewProps {
  data: TripFormData
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const d = new Date(dateStr + "T00:00:00")
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function calculateDays(start: string, end: string): number {
  if (!start || !end) return 0
  const s = new Date(start + "T00:00:00")
  const e = new Date(end + "T00:00:00")
  return Math.max(1, Math.round((e.getTime() - s.getTime()) / 86400000) + 1)
}

const paceLabels: Record<string, string> = {
  relaxed: "Relaxed",
  normal: "Normal",
  packed: "Packed",
}

export function TripStepReview({ data }: TripStepReviewProps) {
  const days = calculateDays(data.startDate, data.endDate)
  const displayName = data.name.trim() || `Trip to ${data.destination}`

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-neu">
      <h2 className="mb-1 text-xl font-bold">{displayName}</h2>
      <p className="mb-5 text-sm text-gray-500">{data.destination}</p>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-5 w-5 text-gray-400" />
          <div>
            <p className="text-sm font-medium">
              {formatDate(data.startDate)} &mdash; {formatDate(data.endDate)}
            </p>
            <p className="text-xs text-gray-500">{days} day{days !== 1 ? "s" : ""}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Users className="h-5 w-5 text-gray-400" />
          <p className="text-sm font-medium">
            {data.travelersCount} traveler{data.travelersCount !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Gauge className="h-5 w-5 text-gray-400" />
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
            {paceLabels[data.pacePreference]} pace
          </span>
        </div>
      </div>
    </div>
  )
}
