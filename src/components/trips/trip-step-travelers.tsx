"use client"

import { Minus, Plus, Coffee, Compass, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { TripFormData } from "@/components/trips/trip-wizard"
import type { PacePreference } from "@/types"

interface TripStepTravelersProps {
  data: TripFormData
  onChange: (updates: Partial<TripFormData>) => void
}

const paceOptions: {
  value: PacePreference
  label: string
  icon: React.ElementType
  description: string
}[] = [
  {
    value: "relaxed",
    label: "Relaxed",
    icon: Coffee,
    description: "Fewer stops, longer stays. 2-3 places per day.",
  },
  {
    value: "normal",
    label: "Normal",
    icon: Compass,
    description: "Balanced pace. 3-4 places per day.",
  },
  {
    value: "packed",
    label: "Packed",
    icon: Zap,
    description: "Maximize stops. 5-6 places per day.",
  },
]

export function TripStepTravelers({ data, onChange }: TripStepTravelersProps) {
  return (
    <div className="space-y-8">
      {/* Traveler count */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-neu">
        <h2 className="mb-5 text-lg font-semibold">How many travelers?</h2>
        <div className="flex items-center justify-center gap-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() =>
              onChange({ travelersCount: Math.max(1, data.travelersCount - 1) })
            }
            disabled={data.travelersCount <= 1}
            className="h-10 w-10 rounded-full"
            aria-label="Decrease traveler count"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-3xl font-bold">{data.travelersCount}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={() =>
              onChange({
                travelersCount: Math.min(20, data.travelersCount + 1),
              })
            }
            disabled={data.travelersCount >= 20}
            className="h-10 w-10 rounded-full"
            aria-label="Increase traveler count"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Pace preference */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">What is your pace?</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {paceOptions.map((option) => {
            const Icon = option.icon
            const isSelected = data.pacePreference === option.value
            return (
              <Button
                key={option.value}
                variant="outline"
                onClick={() => onChange({ pacePreference: option.value })}
                className={`flex h-auto flex-col items-center gap-2 rounded-xl p-4 text-center transition-all ${
                  isSelected
                    ? "border-2 border-brand-accent ring-2 ring-brand-accent/20"
                    : "border border-gray-200 hover:border-gray-300"
                }`}
              >
                <Icon
                  className={`h-6 w-6 ${isSelected ? "text-brand-accent" : "text-gray-500"}`}
                />
                <span className="text-sm font-semibold">{option.label}</span>
                <span className="text-xs text-gray-500">
                  {option.description}
                </span>
              </Button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
