"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Plus, Sparkles, Inbox, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { useItineraryStore } from "@/stores/itinerary-store"
import { useTripStore } from "@/stores/trip-store"
import { PlaceInbox } from "@/components/itinerary/place-inbox"
import { DayColumn } from "@/components/itinerary/day-column"
import { OptimizationPanel } from "@/components/itinerary/optimization-panel"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

export function ItineraryBuilder() {
  const daySlots = useItineraryStore((s) => s.daySlots)
  const isLoadingDaySlots = useItineraryStore((s) => s.isLoadingDaySlots)
  const addDaySlot = useItineraryStore((s) => s.addDaySlot)
  const optimizeRoute = useItineraryStore((s) => s.optimizeRoute)
  const isOptimizing = useItineraryStore((s) => s.isOptimizing)
  const optimizationResult = useItineraryStore((s) => s.optimizationResult)
  const activeTrip = useTripStore((s) => s.activeTrip)
  const [mobileInboxOpen, setMobileInboxOpen] = useState(false)

  const handleAddDay = () => {
    if (!activeTrip) return
    const nextDate = daySlots.length > 0
      ? (() => {
          const last = new Date(daySlots[daySlots.length - 1].date + "T00:00:00")
          last.setDate(last.getDate() + 1)
          return last.toISOString().split("T")[0]
        })()
      : activeTrip.startDate
    addDaySlot(nextDate)
  }

  const handleOptimize = async () => {
    if (daySlots.length > 0) {
      await optimizeRoute(daySlots[0].dayNumber)
      toast.success("Route optimized")
    }
  }

  return (
    <div className="mt-4">
      {/* Toolbar */}
      <div className="mb-4 flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleOptimize}
          disabled={isOptimizing}
          className="rounded-full"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Optimize Route
        </Button>
      </div>

      {/* Optimization panel */}
      {optimizationResult && <OptimizationPanel />}

      {daySlots.length === 0 && !isLoadingDaySlots ? (
        <EmptyState
          icon={<Calendar />}
          title="No days yet"
          description="Add a day to start planning your itinerary."
          action={{ label: "Add Day", onClick: () => handleAddDay() }}
        />
      ) : (
      <>
      {/* Desktop layout */}
      <div className="hidden md:flex md:gap-4">
        <div className="w-80 shrink-0">
          <PlaceInbox />
        </div>
        <div className="flex flex-1 gap-4 overflow-x-auto pb-4">
          {daySlots.map((slot) => (
            <DayColumn key={slot.dayNumber} slot={slot} />
          ))}
          <Button
            variant="ghost"
            onClick={handleAddDay}
            className="flex min-w-[300px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 p-8 text-gray-400 transition-colors hover:border-gray-300 hover:text-gray-500 h-auto"
          >
            <Plus className="h-6 w-6" />
            <span className="text-sm font-medium">Add Day</span>
          </Button>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden">
        <div className="space-y-4">
          {daySlots.map((slot) => (
            <DayColumn key={slot.dayNumber} slot={slot} />
          ))}
          <Button
            variant="ghost"
            onClick={handleAddDay}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 p-6 text-gray-400 transition-colors hover:border-gray-300 hover:text-gray-500 h-auto"
          >
            <Plus className="h-5 w-5" />
            <span className="text-sm font-medium">Add Day</span>
          </Button>
        </div>

        {/* Mobile inbox button */}
        <Sheet open={mobileInboxOpen} onOpenChange={setMobileInboxOpen}>
          <SheetTrigger
            render={
              <Button
                size="icon"
                className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-brand-accent text-white shadow-lg hover:bg-brand-accent/90"
                aria-label="Open place inbox"
              >
                <Inbox className="h-5 w-5" />
              </Button>
            }
          />
          <SheetContent side="bottom" className="max-h-[70vh] overflow-y-auto p-4">
            <SheetHeader>
              <SheetTitle>Place Inbox</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <PlaceInbox />
            </div>
          </SheetContent>
        </Sheet>
      </div>
      </>
      )}
    </div>
  )
}
