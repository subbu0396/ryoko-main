"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { useReelProcessor } from "@/hooks/use-reel-processor"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import type { ProcessingStep } from "@/types"

const STEPS = [
  { key: "analyzing" as const, label: "Analyzing reel..." },
  { key: "extracting" as const, label: "Extracting places..." },
  { key: "building" as const, label: "Building place card..." },
  { key: "done" as const, label: "Done!" },
]

const STEP_INDEX_MAP: Record<ProcessingStep, number> = {
  analyzing: 0,
  extracting: 1,
  building: 2,
  done: 3,
}

export function ProcessingState() {
  const { currentStep, resetQuickConvert } = useReelProcessor()
  const currentIndex = STEP_INDEX_MAP[currentStep]
  const progressValue = ((currentIndex + 1) / STEPS.length) * 100

  return (
    <div className="space-y-6" aria-live="polite">
      <div className="space-y-3">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.key}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
          >
            {i < currentIndex ? (
              <CheckCircle2 className="h-5 w-5 text-green-500" aria-hidden="true" />
            ) : i === currentIndex ? (
              <span className="flex h-5 w-5 items-center justify-center">
                <span className="h-3 w-3 rounded-full bg-brand-accent animate-pulse" />
              </span>
            ) : (
              <span className="flex h-5 w-5 items-center justify-center">
                <span className="h-3 w-3 rounded-full bg-gray-300" />
              </span>
            )}
            <span
              className={
                i < currentIndex
                  ? "text-sm text-gray-500 line-through"
                  : i === currentIndex
                    ? "text-sm font-medium text-foreground"
                    : "text-sm text-gray-400"
              }
            >
              {step.label}
            </span>
          </motion.div>
        ))}
      </div>
      <Progress value={progressValue} />
      <Button variant="outline" size="sm" onClick={resetQuickConvert} className="w-full">
        Cancel
      </Button>
    </div>
  )
}
