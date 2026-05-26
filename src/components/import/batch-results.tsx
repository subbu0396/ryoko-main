"use client"

import { useState, useEffect } from "react"
import { CheckCircle2, XCircle, ListPlus, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { VerifyRejectActions } from "@/components/shared/verify-reject-actions"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CategoryBadge } from "@/components/shared/category-badge"
import { ConfidenceIndicator } from "@/components/import/confidence-indicator"
import { EnrichmentPanel } from "@/components/import/enrichment-panel"
import { CreateListDialog } from "@/components/places/create-list-dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { usePlaceStore } from "@/stores/place-store"
import type { PlaceCard } from "@/types"

interface BatchResultsProps {
  results: PlaceCard[]
  onReset: () => void
}

export function BatchResults({ results, onReset }: BatchResultsProps) {
  if (results.length === 0) {
    return (
      <EmptyState
        icon={<AlertTriangle />}
        title="No places extracted"
        description="The import was cancelled or none of the URLs could be processed. Try again with different URLs."
        action={{ label: "Import More", onClick: onReset }}
      />
    )
  }

  return <BatchResultsInner results={results} onReset={onReset} />
}

function BatchResultsInner({ results, onReset }: BatchResultsProps) {
  const [selectedCard, setSelectedCard] = useState<PlaceCard | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [createListOpen, setCreateListOpen] = useState(false)

  const researchLists = usePlaceStore((s) => s.researchLists)
  const placeCards = usePlaceStore((s) => s.placeCards)
  const addPlaceCards = usePlaceStore((s) => s.addPlaceCards)
  const batchVerify = usePlaceStore((s) => s.batchVerify)
  const batchReject = usePlaceStore((s) => s.batchReject)
  const verifyPlace = usePlaceStore((s) => s.verifyPlace)
  const rejectPlace = usePlaceStore((s) => s.rejectPlace)
  const addToResearchList = usePlaceStore((s) => s.addToResearchList)

  // Merge results into store once on mount
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added && results.length > 0) {
      const existingIds = new Set(usePlaceStore.getState().placeCards.map((c) => c.id))
      const newCards = results.filter((r) => !existingIds.has(r.id))
      if (newCards.length > 0) {
        addPlaceCards(newCards)
        toast.success(`Added ${newCards.length} place${newCards.length !== 1 ? "s" : ""} to your library`)
      }
      setAdded(true)
    }
  }, [results, added, addPlaceCards])

  const ids = results.map((r) => r.id)

  // Get live versions from store
  const liveResults = usePlaceStore((s) =>
    results.map((r) => s.placeCards.find((c) => c.id === r.id) ?? r)
  )

  const verified = liveResults.filter((r) => r.verificationStatus === "verified").length
  const rejected = liveResults.filter((r) => r.verificationStatus === "rejected").length

  function handleVerifyAll() {
    batchVerify(ids)
  }

  function handleRejectLowConfidence() {
    const lowIds = results.filter((r) => r.confidenceScore < 70).map((r) => r.id)
    batchReject(lowIds)
  }

  function handleAddToList(listId: string) {
    if (listId === "__new__") {
      setCreateListOpen(true)
      return
    }
    addToResearchList(listId, ids)
  }

  function handleCardClick(card: PlaceCard) {
    setSelectedCard(card)
    setSheetOpen(true)
  }

  return (
    <>
      <div className="space-y-6">
        {/* Summary */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <span>
            <strong>{results.length}</strong> places extracted
          </span>
          <span className="text-green-600">
            <strong>{verified}</strong> verified
          </span>
          <span className="text-red-500">
            <strong>{rejected}</strong> rejected
          </span>
        </div>

        {/* Batch action bar */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow-neu">
          <Button
            variant="outline"
            className="border-green-300 text-green-600 hover:bg-green-50"
            onClick={handleVerifyAll}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Verify All
          </Button>
          <Button
            variant="outline"
            className="border-red-300 text-red-500 hover:bg-red-50"
            onClick={handleRejectLowConfidence}
          >
            <XCircle className="h-4 w-4" aria-hidden="true" />
            Reject Low Confidence
          </Button>

          <div className="flex items-center gap-2">
            <ListPlus className="h-4 w-4 text-gray-400" aria-hidden="true" />
            <Select onValueChange={(val) => { if (typeof val === "string") handleAddToList(val) }}>
              <SelectTrigger className="w-48" aria-label="Add all to research list">
                <SelectValue placeholder="Add All to List..." />
              </SelectTrigger>
              <SelectContent>
                {researchLists.map((list) => (
                  <SelectItem key={list.id} value={list.id}>
                    {list.name}
                  </SelectItem>
                ))}
                <SelectItem value="__new__">+ New List</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" className="ml-auto" onClick={onReset}>
            Import More
          </Button>
        </div>

        {/* Results grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {liveResults.map((card) => (
            <article
              key={card.id}
              role="button"
              tabIndex={0}
              onClick={() => handleCardClick(card)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  handleCardClick(card)
                }
              }}
              className="cursor-pointer rounded-xl bg-white p-4 shadow-neu-sm transition-all hover:-translate-y-0.5 hover:shadow-neu"
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{card.name}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <CategoryBadge category={card.category} />
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <ConfidenceIndicator score={card.confidenceScore} />
              </div>

              <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                <VerifyRejectActions
                  placeId={card.id}
                  status={card.verificationStatus}
                  onVerify={() => verifyPlace(card.id)}
                  onReject={() => rejectPlace(card.id)}
                  size="sm"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Enrichment sheet */}
      {selectedCard && (
        <EnrichmentPanel
          placeCard={
            usePlaceStore.getState().placeCards.find((c) => c.id === selectedCard.id) ??
            selectedCard
          }
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
        />
      )}

      {/* Create list dialog */}
      <CreateListDialog open={createListOpen} onOpenChange={setCreateListOpen} />
    </>
  )
}
