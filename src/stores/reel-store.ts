import { create } from "zustand"
import type { ReelImportJob, PlaceCard, ProcessingStep } from "@/types"
import { genId, mockPlaceCards } from "@/lib/mock-data"

function uniquePlaceId(): string {
  const ts = Date.now().toString(36)
  const rand = Math.random().toString(36).slice(2, 8)
  return `place_x_${ts}_${rand}`
}

interface ReelState {
  importJobs: ReelImportJob[]
  currentJob: ReelImportJob | null
  quickConvertResult: PlaceCard | null
  quickConvertState: "idle" | "validating" | "processing" | "complete" | "error"
  currentStep: ProcessingStep
  error: string | null

  // Actions
  startQuickConvert: (url: string) => Promise<void>
  resetQuickConvert: () => void
  startBulkImport: (urls: string[]) => void
}

const URL_PATTERNS = [
  /instagram\.com\/reel\//,
  /tiktok\.com\/@[^/]+\/video\//,
]

function isValidReelUrl(url: string): boolean {
  return URL_PATTERNS.some((pattern) => pattern.test(url))
}

export const useReelStore = create<ReelState>((set) => ({
  importJobs: [],
  currentJob: null,
  quickConvertResult: null,
  quickConvertState: "idle",
  currentStep: "analyzing",
  error: null,

  startQuickConvert: async (url) => {
    if (!isValidReelUrl(url)) {
      set({
        quickConvertState: "error",
        error: "Invalid URL. Please provide an Instagram Reel or TikTok video link.",
      })
      return
    }

    set({ quickConvertState: "validating", error: null, currentStep: "analyzing" })

    await new Promise((r) => setTimeout(r, 100))

    set({ quickConvertState: "processing", currentStep: "analyzing" })

    await new Promise((r) => setTimeout(r, 600))
    set({ currentStep: "extracting" })

    await new Promise((r) => setTimeout(r, 600))
    set({ currentStep: "building" })

    await new Promise((r) => setTimeout(r, 600))
    const idx = Math.floor(Math.random() * mockPlaceCards.length)
    const template = mockPlaceCards[idx]
    set({
      currentStep: "done",
      quickConvertState: "complete",
      quickConvertResult: {
        ...template,
        id: uniquePlaceId(),
        tripId: undefined,
        dayNumber: undefined,
      },
    })
  },

  resetQuickConvert: () =>
    set({
      quickConvertResult: null,
      quickConvertState: "idle",
      currentStep: "analyzing",
      error: null,
    }),

  startBulkImport: (urls) => {
    const job: ReelImportJob = {
      id: genId("job"),
      urls,
      status: "pending",
      progress: 0,
      results: [],
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      importJobs: [...state.importJobs, job],
      currentJob: job,
    }))
  },
}))
