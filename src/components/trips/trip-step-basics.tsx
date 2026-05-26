"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { TripFormData } from "@/components/trips/trip-wizard"

interface TripStepBasicsProps {
  data: TripFormData
  onChange: (updates: Partial<TripFormData>) => void
}

export function TripStepBasics({ data, onChange }: TripStepBasicsProps) {
  const [touched, setTouched] = useState({ destination: false, startDate: false, endDate: false })
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-neu">
      <h2 className="mb-5 text-lg font-semibold">Where are you headed?</h2>

      <div className="space-y-4">
        {/* Destination */}
        <div>
          <label htmlFor="destination" className="mb-1 block text-sm font-medium text-gray-700">
            Destination
          </label>
          <div className="relative">
            <MapPin className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              id="destination"
              placeholder="Where are you going?"
              value={data.destination}
              onChange={(e) => onChange({ destination: e.target.value })}
              onBlur={() => setTouched((t) => ({ ...t, destination: true }))}
              className="pl-9"
            />
            {touched.destination && !data.destination && (
              <p className="text-xs text-red-500 mt-1">Destination is required</p>
            )}
          </div>
        </div>

        {/* Trip Name */}
        <div>
          <label htmlFor="tripName" className="mb-1 block text-sm font-medium text-gray-700">
            Trip Name
          </label>
          <Input
            id="tripName"
            placeholder="Give your trip a name"
            value={data.name}
            onChange={(e) => onChange({ name: e.target.value })}
            onBlur={() => {
              if (!data.name.trim() && data.destination.trim()) {
                onChange({ name: `Trip to ${data.destination}` })
              }
            }}
          />
        </div>

        {/* Date range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="mb-1 block text-sm font-medium text-gray-700">
              Start Date
            </label>
            <Input
              id="startDate"
              type="date"
              value={data.startDate}
              onChange={(e) => onChange({ startDate: e.target.value })}
              onBlur={() => setTouched((t) => ({ ...t, startDate: true }))}
            />
            {touched.startDate && !data.startDate && (
              <p className="text-xs text-red-500 mt-1">Start date is required</p>
            )}
          </div>
          <div>
            <label htmlFor="endDate" className="mb-1 block text-sm font-medium text-gray-700">
              End Date
            </label>
            <Input
              id="endDate"
              type="date"
              value={data.endDate}
              min={data.startDate || undefined}
              onChange={(e) => onChange({ endDate: e.target.value })}
              onBlur={() => setTouched((t) => ({ ...t, endDate: true }))}
            />
            {touched.endDate && !data.endDate && (
              <p className="text-xs text-red-500 mt-1">End date is required</p>
            )}
          </div>
        </div>

        {data.startDate && data.endDate && data.endDate < data.startDate && (
          <p className="text-sm text-red-500">End date must be on or after the start date.</p>
        )}
      </div>
    </div>
  )
}
