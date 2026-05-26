import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Trip } from "@/types"
import { genId, mockTrips } from "@/lib/mock-data"
import { mockLatency, shouldFail, MockOpError } from "@/lib/mock-latency"

interface TripState {
  trips: Trip[]
  activeTrip: Trip | null
  isLoadingTrips: boolean
  tripsError: string | null

  loadTrips: () => Promise<void>
  createTrip: (
    data: Omit<Trip, "id" | "createdAt" | "updatedAt" | "status" | "coverImageUrl">
  ) => Promise<string>
  updateTrip: (id: string, updates: Partial<Trip>) => Promise<void>
  deleteTrip: (id: string) => Promise<void>
  setActiveTrip: (id: string | null) => void
  touchTrip: (id: string) => void
  getMostRecentTrip: () => Trip | null
}

export const useTripStore = create<TripState>()(
  persist(
    (set, get) => ({
      trips: [],
      activeTrip: null,
      isLoadingTrips: false,
      tripsError: null,

      loadTrips: async () => {
        if (get().isLoadingTrips) return
        if (get().trips.length > 0) return
        set({ isLoadingTrips: true, tripsError: null })
        try {
          await mockLatency("read")
          if (shouldFail()) throw new MockOpError("Failed to load trips.")
          set({ trips: mockTrips, isLoadingTrips: false })
        } catch (e) {
          set({
            isLoadingTrips: false,
            tripsError: e instanceof Error ? e.message : "Failed to load trips.",
          })
        }
      },

      createTrip: async (data) => {
        const id = genId("trip")
        const now = new Date().toISOString()
        const trip: Trip = {
          ...data,
          id,
          status: "planning",
          coverImageUrl: "",
          createdAt: now,
          updatedAt: now,
        }
        const snapshot = get().trips
        set((state) => ({
          trips: [...state.trips, trip],
        }))
        try {
          await mockLatency("write")
          if (shouldFail()) throw new MockOpError("Failed to create trip.")
          return id
        } catch (e) {
          set({ trips: snapshot })
          throw e
        }
      },

      updateTrip: async (id, updates) => {
        const snapshot = { trips: get().trips, activeTrip: get().activeTrip }
        set((state) => ({
          trips: state.trips.map((t) => (t.id === id ? { ...t, ...updates } : t)),
          activeTrip:
            state.activeTrip?.id === id
              ? { ...state.activeTrip, ...updates }
              : state.activeTrip,
        }))
        try {
          await mockLatency("write")
          if (shouldFail()) throw new MockOpError("Failed to update trip.")
        } catch (e) {
          set(snapshot)
          throw e
        }
      },

      deleteTrip: async (id) => {
        const snapshot = { trips: get().trips, activeTrip: get().activeTrip }
        set((state) => ({
          trips: state.trips.filter((t) => t.id !== id),
          activeTrip: state.activeTrip?.id === id ? null : state.activeTrip,
        }))
        try {
          await mockLatency("write")
          if (shouldFail()) throw new MockOpError("Failed to delete trip.")
        } catch (e) {
          set(snapshot)
          throw e
        }
      },

      setActiveTrip: (id) => {
        if (id === null) {
          set({ activeTrip: null })
          return
        }
        const trip = get().trips.find((t) => t.id === id) ?? null
        set({ activeTrip: trip })
      },

      touchTrip: (id) => {
        const now = new Date().toISOString()
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === id ? { ...t, updatedAt: now } : t
          ),
          activeTrip:
            state.activeTrip?.id === id
              ? { ...state.activeTrip, updatedAt: now }
              : state.activeTrip,
        }))
      },

      getMostRecentTrip: () => {
        const trips = get().trips
        if (trips.length === 0) return null
        return [...trips].sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        )[0]
      },
    }),
    {
      name: "ryoko-trips",
      partialize: (state) => ({
        trips: state.trips,
      }),
    }
  )
)
