"use client"

import { create } from "zustand"
import type { PlaceCategory } from "@/types"

interface MapState {
  selectedPinId: string | null
  activeDayFilter: number | null
  categoryFilters: Record<PlaceCategory, boolean>
  verifiedOnly: boolean

  selectPin: (id: string | null) => void
  setDayFilter: (day: number | null) => void
  toggleCategory: (category: PlaceCategory) => void
  setVerifiedOnly: (value: boolean) => void
  resetFilters: () => void
}

const allCategoriesEnabled: Record<PlaceCategory, boolean> = {
  restaurant: true,
  hotel: true,
  attraction: true,
  cafe: true,
  bar: true,
  shop: true,
  landmark: true,
}

export const useMapState = create<MapState>((set) => ({
  selectedPinId: null,
  activeDayFilter: null,
  categoryFilters: { ...allCategoriesEnabled },
  verifiedOnly: false,

  selectPin: (id) => set({ selectedPinId: id }),
  setDayFilter: (day) => set({ activeDayFilter: day }),

  toggleCategory: (category) =>
    set((state) => ({
      categoryFilters: {
        ...state.categoryFilters,
        [category]: !state.categoryFilters[category],
      },
    })),

  setVerifiedOnly: (value) => set({ verifiedOnly: value }),

  resetFilters: () =>
    set({
      activeDayFilter: null,
      categoryFilters: { ...allCategoriesEnabled },
      verifiedOnly: false,
    }),
}))
