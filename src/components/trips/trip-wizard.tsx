"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useTripStore } from "@/stores/trip-store"
import { useToastAction } from "@/hooks/use-toast-action"
import { TripStepBasics } from "@/components/trips/trip-step-basics"
import { TripStepTravelers } from "@/components/trips/trip-step-travelers"
import { TripStepReview } from "@/components/trips/trip-step-review"
import type { PacePreference } from "@/types"

export interface TripFormData {
  destination: string
  name: string
  startDate: string
  endDate: string
  travelersCount: number
  pacePreference: PacePreference
}

const STEPS = ["Basics", "Travelers", "Review"] as const

export function TripWizard() {
  const router = useRouter()
  const createTrip = useTripStore((s) => s.createTrip)
  const { run, isPending } = useToastAction()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [formData, setFormData] = useState<TripFormData>({
    destination: "",
    name: "",
    startDate: "",
    endDate: "",
    travelersCount: 2,
    pacePreference: "normal",
  })

  const updateFormData = (updates: Partial<TripFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const canGoNext = () => {
    if (step === 0) {
      return (
        formData.destination.trim() !== "" &&
        formData.startDate !== "" &&
        formData.endDate !== "" &&
        formData.endDate >= formData.startDate
      )
    }
    return true
  }

  const goNext = () => {
    if (step < STEPS.length - 1) {
      setDirection(1)
      setStep((s) => s + 1)
    }
  }

  const goBack = () => {
    if (step > 0) {
      setDirection(-1)
      setStep((s) => s - 1)
    }
  }

  const handleCreate = async () => {
    const tripName =
      formData.name.trim() || `Trip to ${formData.destination}`
    const res = await run(
      () =>
        createTrip({
          name: tripName,
          destination: formData.destination,
          startDate: formData.startDate,
          endDate: formData.endDate,
          travelersCount: formData.travelersCount,
          pacePreference: formData.pacePreference,
          baseLocation: formData.destination,
          guideId: undefined,
        }),
      { success: "Trip created", error: "Couldn't create trip" }
    )
    if (res.ok) router.push(`/app/trips/${res.result}`)
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  }

  return (
    <div>
      {/* Progress indicator */}
      <div className="mb-8 flex items-center justify-center gap-0">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  i < step
                    ? "bg-foreground text-background"
                    : i === step
                      ? "bg-brand-accent text-white"
                      : "border-2 border-gray-300 text-gray-400"
                }`}
              >
                {i + 1}
              </div>
              <span className="mt-1 text-xs text-gray-500">{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`mx-2 h-0.5 w-12 ${
                  i < step ? "bg-foreground" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="relative min-h-[320px] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 && (
              <TripStepBasics data={formData} onChange={updateFormData} />
            )}
            {step === 1 && (
              <TripStepTravelers data={formData} onChange={updateFormData} />
            )}
            {step === 2 && <TripStepReview data={formData} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="mt-6 flex items-center justify-between">
        <Button
          variant="outline"
          onClick={goBack}
          disabled={step === 0 || isPending}
          className="rounded-full px-6"
        >
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button
            onClick={goNext}
            disabled={!canGoNext() || isPending}
            className="rounded-full bg-brand-accent px-6 text-white hover:bg-brand-accent/90"
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleCreate}
            isLoading={isPending}
            loadingText="Creating..."
            className="rounded-full bg-brand-accent px-6 text-white hover:bg-brand-accent/90"
          >
            Create Trip
          </Button>
        )}
      </div>
    </div>
  )
}
