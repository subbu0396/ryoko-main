import { create } from "zustand"
import { persist } from "zustand/middleware"
import type {
  PlaceCard,
  ResearchList,
  PlaceCategory,
  VerificationStatus,
  PriceLevel,
} from "@/types"
import { genId, mockPlaceCards, mockResearchLists } from "@/lib/mock-data"
import { mockLatency, shouldFail, MockOpError } from "@/lib/mock-latency"
import { useTripStore } from "@/stores/trip-store"

interface PlaceState {
  placeCards: PlaceCard[]
  researchLists: ResearchList[]
  isLoadingPlaces: boolean
  isLoadingResearchLists: boolean
  placesError: string | null
  researchListsError: string | null
  filters: {
    categories: PlaceCategory[]
    verificationStatus: VerificationStatus | "all"
    minConfidence: number
    priceLevels: PriceLevel[]
    search: string
  }

  loadPlaces: () => Promise<void>
  addPlaceCard: (card: PlaceCard) => Promise<void>
  addPlaceCards: (cards: PlaceCard[]) => Promise<void>
  updatePlaceCard: (id: string, updates: Partial<PlaceCard>) => Promise<void>
  deletePlaceCard: (id: string) => Promise<void>
  verifyPlace: (id: string) => Promise<void>
  rejectPlace: (id: string) => Promise<void>
  batchVerify: (ids: string[]) => Promise<void>
  batchReject: (ids: string[]) => Promise<void>

  // Research lists
  loadResearchLists: () => Promise<void>
  createResearchList: (data: { name: string; description: string; tags: string[] }) => Promise<string>
  updateResearchList: (id: string, updates: Partial<Omit<ResearchList, "id" | "createdAt">>) => Promise<void>
  deleteResearchList: (id: string) => Promise<void>
  addToResearchList: (listId: string, cardIds: string[]) => Promise<void>
  removeFromResearchList: (listId: string, cardId: string) => Promise<void>

  // Filters
  setFilters: (filters: Partial<PlaceState["filters"]>) => void
  resetFilters: () => void

  // Computed
  filteredPlaceCards: () => PlaceCard[]
}

const defaultFilters: PlaceState["filters"] = {
  categories: [],
  verificationStatus: "all",
  minConfidence: 0,
  priceLevels: [],
  search: "",
}

export const usePlaceStore = create<PlaceState>()(
  persist(
    (set, get) => ({
  placeCards: [],
  researchLists: [],
  isLoadingPlaces: false,
  isLoadingResearchLists: false,
  placesError: null,
  researchListsError: null,
  filters: { ...defaultFilters },

  loadPlaces: async () => {
    if (get().isLoadingPlaces) return
    if (get().placeCards.length > 0) return
    set({ isLoadingPlaces: true, placesError: null })
    try {
      await mockLatency("read")
      if (shouldFail()) throw new MockOpError("Failed to load places.")
      set({ placeCards: mockPlaceCards, isLoadingPlaces: false })
    } catch (e) {
      set({ isLoadingPlaces: false, placesError: e instanceof Error ? e.message : "Failed to load places." })
    }
  },

  addPlaceCard: async (card) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: [...state.placeCards, card],
    }))
    if (card.tripId) {
      useTripStore.getState().touchTrip(card.tripId)
    }
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to add place.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  addPlaceCards: async (cards) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: [...state.placeCards, ...cards],
    }))
    try {
      await mockLatency("bulk")
      if (shouldFail()) throw new MockOpError("Failed to add places.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  updatePlaceCard: async (id, updates) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: state.placeCards.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to update place.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  deletePlaceCard: async (id) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: state.placeCards.filter((c) => c.id !== id),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to delete place.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  verifyPlace: async (id) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: state.placeCards.map((c) =>
        c.id === id ? { ...c, verificationStatus: "verified" as const } : c
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to verify place.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  rejectPlace: async (id) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: state.placeCards.map((c) =>
        c.id === id ? { ...c, verificationStatus: "rejected" as const } : c
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to reject place.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  batchVerify: async (ids) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: state.placeCards.map((c) =>
        ids.includes(c.id) ? { ...c, verificationStatus: "verified" as const } : c
      ),
    }))
    try {
      await mockLatency("bulk")
      if (shouldFail()) throw new MockOpError("Failed to verify places.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  batchReject: async (ids) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      placeCards: state.placeCards.map((c) =>
        ids.includes(c.id) ? { ...c, verificationStatus: "rejected" as const } : c
      ),
    }))
    try {
      await mockLatency("bulk")
      if (shouldFail()) throw new MockOpError("Failed to reject places.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  // Research lists
  loadResearchLists: async () => {
    if (get().isLoadingResearchLists) return
    if (get().researchLists.length > 0) return
    set({ isLoadingResearchLists: true, researchListsError: null })
    try {
      await mockLatency("read")
      if (shouldFail()) throw new MockOpError("Failed to load research lists.")
      set({ researchLists: mockResearchLists, isLoadingResearchLists: false })
    } catch (e) {
      set({ isLoadingResearchLists: false, researchListsError: e instanceof Error ? e.message : "Failed to load research lists." })
    }
  },

  createResearchList: async (data) => {
    const id = genId("rlist")
    const list: ResearchList = {
      id,
      name: data.name,
      description: data.description,
      placeCardIds: [],
      tags: data.tags,
      createdAt: new Date().toISOString(),
    }
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      researchLists: [...state.researchLists, list],
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to create research list.")
    } catch (e) {
      set(snapshot)
      throw e
    }
    return id
  },

  updateResearchList: async (id, updates) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      researchLists: state.researchLists.map((l) =>
        l.id === id ? { ...l, ...updates } : l
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to update research list.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  deleteResearchList: async (id) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      researchLists: state.researchLists.filter((l) => l.id !== id),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to delete research list.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  addToResearchList: async (listId, cardIds) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      researchLists: state.researchLists.map((l) =>
        l.id === listId
          ? {
              ...l,
              placeCardIds: [
                ...l.placeCardIds,
                ...cardIds.filter((id) => !l.placeCardIds.includes(id)),
              ],
            }
          : l
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to add to research list.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  removeFromResearchList: async (listId, cardId) => {
    const snapshot = { placeCards: get().placeCards, researchLists: get().researchLists }
    set((state) => ({
      researchLists: state.researchLists.map((l) =>
        l.id === listId
          ? { ...l, placeCardIds: l.placeCardIds.filter((id) => id !== cardId) }
          : l
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to remove from research list.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  // Filters
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  resetFilters: () =>
    set({ filters: { ...defaultFilters } }),

  // Computed
  filteredPlaceCards: () => {
    const { placeCards, filters } = get()

    return placeCards.filter((card) => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(card.category)) {
        return false
      }

      // Verification status filter
      if (
        filters.verificationStatus !== "all" &&
        card.verificationStatus !== filters.verificationStatus
      ) {
        return false
      }

      // Minimum confidence filter
      if (card.confidenceScore < filters.minConfidence) {
        return false
      }

      // Price level filter
      if (filters.priceLevels.length > 0 && !filters.priceLevels.includes(card.priceLevel)) {
        return false
      }

      // Search filter
      if (filters.search) {
        const query = filters.search.toLowerCase()
        const matchesName = card.name.toLowerCase().includes(query)
        const matchesDescription = card.description.toLowerCase().includes(query)
        const matchesTags = card.tags.some((t) => t.toLowerCase().includes(query))
        if (!matchesName && !matchesDescription && !matchesTags) {
          return false
        }
      }

      return true
    })
  },
    }),
    {
      name: "ryoko-places",
      partialize: (state) => ({
        placeCards: state.placeCards,
        researchLists: state.researchLists,
      }),
    }
  )
)
