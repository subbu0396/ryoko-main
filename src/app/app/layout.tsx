"use client"

import { useEffect } from "react"
import { AppNavbar } from "@/components/layout/app-navbar"
// Boneyard skeleton registry — uncomment after running: npx boneyard-js build
// import './bones/registry'
import { useTripStore } from "@/stores/trip-store"
import { usePlaceStore } from "@/stores/place-store"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useTripStore.getState().loadTrips()
    void usePlaceStore.getState().loadPlaces()
    void usePlaceStore.getState().loadResearchLists()
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AppNavbar />
      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
          {children}
        </div>
      </main>
    </div>
  )
}
