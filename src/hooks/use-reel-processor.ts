"use client"

import { useReelStore } from "@/stores/reel-store"

export function useReelProcessor() {
  const state = useReelStore((s) => s.quickConvertState)
  const currentStep = useReelStore((s) => s.currentStep)
  const result = useReelStore((s) => s.quickConvertResult)
  const error = useReelStore((s) => s.error)
  const startQuickConvert = useReelStore((s) => s.startQuickConvert)
  const resetQuickConvert = useReelStore((s) => s.resetQuickConvert)

  return { state, currentStep, result, error, startQuickConvert, resetQuickConvert }
}
