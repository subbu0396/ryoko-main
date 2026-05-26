import { create } from "zustand"
import type { DaySlot } from "@/types"
import { mockDaySlots, tokyoDaySlots, santoriniDaySlots, mockTrips } from "@/lib/mock-data"
import { mockLatency, shouldFail, MockOpError } from "@/lib/mock-latency"

interface ItineraryState {
  daySlots: DaySlot[]
  preOptimizationSlots: DaySlot[] | null
  optimizationResult: { before: string; after: string; savings: string } | null
  isLoadingDaySlots: boolean
  isOptimizing: boolean
  daySlotsError: string | null

  loadDaySlots: (tripId: string) => Promise<void>
  addDaySlot: (date: string, title?: string) => Promise<void>
  removeDaySlot: (dayNumber: number) => Promise<void>
  updateDayTitle: (dayNumber: number, title: string) => Promise<void>
  assignPlaceToDay: (placeId: string, dayNumber: number) => Promise<void>
  removePlaceFromDay: (placeId: string, dayNumber: number) => Promise<void>
  reorderPlaces: (dayNumber: number, fromIndex: number, toIndex: number) => Promise<void>
  optimizeRoute: (dayNumber: number) => Promise<void>
  applyOptimization: () => void
  dismissOptimization: () => void
  clearOptimization: () => void
}

export const useItineraryStore = create<ItineraryState>((set, get) => ({
  daySlots: [],
  preOptimizationSlots: null,
  optimizationResult: null,
  isLoadingDaySlots: false,
  isOptimizing: false,
  daySlotsError: null,

  loadDaySlots: async (tripId) => {
    if (get().isLoadingDaySlots) return
    set({ isLoadingDaySlots: true, daySlotsError: null })
    try {
      await mockLatency("read")
      if (shouldFail()) throw new MockOpError("Failed to load itinerary.")

      const baliTripId = mockTrips[0]?.id
      const tokyoTripId = mockTrips[1]?.id
      const santoriniTripId = mockTrips[2]?.id

      let slots: DaySlot[] = []
      if (tripId === baliTripId) {
        slots = mockDaySlots
      } else if (tripId === tokyoTripId) {
        slots = tokyoDaySlots
      } else if (tripId === santoriniTripId) {
        slots = santoriniDaySlots
      }

      set({ daySlots: slots, isLoadingDaySlots: false })
    } catch (e) {
      set({
        isLoadingDaySlots: false,
        daySlotsError: e instanceof Error ? e.message : "Failed to load itinerary.",
      })
    }
  },

  addDaySlot: async (date, title) => {
    const { daySlots } = get()
    const snapshot = { daySlots }
    const nextDayNumber =
      daySlots.length > 0 ? Math.max(...daySlots.map((d) => d.dayNumber)) + 1 : 1
    const slot: DaySlot = {
      dayNumber: nextDayNumber,
      date,
      title: title ?? `Day ${nextDayNumber}`,
      placeIds: [],
    }
    set((state) => ({
      daySlots: [...state.daySlots, slot],
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to add day.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  removeDaySlot: async (dayNumber) => {
    const snapshot = { daySlots: get().daySlots }
    set((state) => ({
      daySlots: state.daySlots.filter((d) => d.dayNumber !== dayNumber),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to remove day.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  updateDayTitle: async (dayNumber, title) => {
    const snapshot = { daySlots: get().daySlots }
    set((state) => ({
      daySlots: state.daySlots.map((d) =>
        d.dayNumber === dayNumber ? { ...d, title } : d
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to update day title.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  assignPlaceToDay: async (placeId, dayNumber) => {
    const snapshot = { daySlots: get().daySlots }
    set((state) => ({
      daySlots: state.daySlots.map((d) =>
        d.dayNumber === dayNumber && !d.placeIds.includes(placeId)
          ? { ...d, placeIds: [...d.placeIds, placeId] }
          : d
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to assign place.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  removePlaceFromDay: async (placeId, dayNumber) => {
    const snapshot = { daySlots: get().daySlots }
    set((state) => ({
      daySlots: state.daySlots.map((d) =>
        d.dayNumber === dayNumber
          ? { ...d, placeIds: d.placeIds.filter((id) => id !== placeId) }
          : d
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to remove place from day.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  reorderPlaces: async (dayNumber, fromIndex, toIndex) => {
    const snapshot = { daySlots: get().daySlots }
    set((state) => ({
      daySlots: state.daySlots.map((d) => {
        if (d.dayNumber !== dayNumber) return d
        const ids = [...d.placeIds]
        const [moved] = ids.splice(fromIndex, 1)
        ids.splice(toIndex, 0, moved)
        return { ...d, placeIds: ids }
      }),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to reorder places.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  optimizeRoute: async (dayNumber) => {
    const slot = get().daySlots.find((d) => d.dayNumber === dayNumber)
    if (!slot || slot.placeIds.length < 2) return

    const preOptimizationSlots = get().daySlots.map((d) => ({ ...d, placeIds: [...d.placeIds] }))
    set({ isOptimizing: true })

    try {
      await mockLatency("optimize")
      if (shouldFail()) throw new MockOpError("Failed to optimize route.")

      const optimized = [...slot.placeIds].reverse()
      set((state) => ({
        isOptimizing: false,
        preOptimizationSlots,
        daySlots: state.daySlots.map((d) =>
          d.dayNumber === dayNumber
            ? { ...d, placeIds: optimized, totalTravelTime: "28 min" }
            : d
        ),
        optimizationResult: {
          before: "45 min",
          after: "28 min",
          savings: "17 min saved",
        },
      }))
    } catch (e) {
      set({ isOptimizing: false })
      throw e
    }
  },

  applyOptimization: () =>
    set({ optimizationResult: null, preOptimizationSlots: null }),

  dismissOptimization: () => {
    const { preOptimizationSlots } = get()
    if (preOptimizationSlots) {
      set({ daySlots: preOptimizationSlots, optimizationResult: null, preOptimizationSlots: null })
    } else {
      set({ optimizationResult: null })
    }
  },

  clearOptimization: () =>
    set({ optimizationResult: null, preOptimizationSlots: null }),
}))
