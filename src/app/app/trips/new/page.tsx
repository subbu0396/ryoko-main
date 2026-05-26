"use client"

import { TripWizard } from "@/components/trips/trip-wizard"

export default function NewTripPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold">Create New Trip</h1>
      <TripWizard />
    </div>
  )
}
