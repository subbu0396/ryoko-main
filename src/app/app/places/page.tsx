"use client"

import { useState, useMemo, useCallback } from "react"
import Link from "next/link"
import {
  Plus,
  MapPin,
  List,
  LayoutGrid,
  LayoutList,
  Download,
  ExternalLink,
  AlertTriangle,
} from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { AnimatedSection } from "@/components/shared/animated-section"
import { EmptyState } from "@/components/shared/empty-state"
import { PlaceCardFull } from "@/components/places/place-card-full"
import { PlaceFilters } from "@/components/places/place-filters"
import { ResearchListCard } from "@/components/places/research-list-card"
import { CreateListDialog } from "@/components/places/create-list-dialog"
import { BulkActionBar } from "@/components/places/bulk-action-bar"
import { EnrichmentPanel } from "@/components/import/enrichment-panel"
import { SkeletonPlaces } from "@/components/shared/skeleton-places"
import { usePlaceStore } from "@/stores/place-store"
import { useTripStore } from "@/stores/trip-store"
import type { PlaceCard } from "@/types"

type SortOption = "name-asc" | "rating-desc" | "confidence-desc" | "recent"
type ViewMode = "grid" | "list"

const ITEMS_PER_PAGE = 12

export default function PlacesPage() {
  const filteredPlaceCards = usePlaceStore((s) => s.filteredPlaceCards)
  const placeCards = usePlaceStore((s) => s.placeCards)
  const researchLists = usePlaceStore((s) => s.researchLists)
  const isLoadingPlaces = usePlaceStore((s) => s.isLoadingPlaces)
  const placesError = usePlaceStore((s) => s.placesError)
  const loadPlaces = usePlaceStore((s) => s.loadPlaces)
  const batchVerify = usePlaceStore((s) => s.batchVerify)
  const batchReject = usePlaceStore((s) => s.batchReject)
  const deletePlaceCard = usePlaceStore((s) => s.deletePlaceCard)
  const addToResearchList = usePlaceStore((s) => s.addToResearchList)
  const updatePlaceCard = usePlaceStore((s) => s.updatePlaceCard)
  const resetFilters = usePlaceStore((s) => s.resetFilters)
  const trips = useTripStore((s) => s.trips)

  const [createListOpen, setCreateListOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<PlaceCard | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  // All Places tab state
  const [sortBy, setSortBy] = useState<SortOption>("recent")
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)

  // Saved for Trip tab state
  const [selectedTripId, setSelectedTripId] = useState<string>("")

  const places = filteredPlaceCards()

  // Sort places
  const sortedPlaces = useMemo(() => {
    const sorted = [...places]
    switch (sortBy) {
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case "confidence-desc":
        sorted.sort((a, b) => b.confidenceScore - a.confidenceScore)
        break
      case "recent":
      default:
        // Keep original order (most recently added last in array, so reverse)
        sorted.reverse()
        break
    }
    return sorted
  }, [places, sortBy])

  // Paginated places
  const visiblePlaces = useMemo(
    () => sortedPlaces.slice(0, visibleCount),
    [sortedPlaces, visibleCount]
  )

  // Saved for trip places
  const tripPlaces = useMemo(() => {
    if (!selectedTripId) return []
    return placeCards.filter((c) => c.tripId === selectedTripId)
  }, [placeCards, selectedTripId])

  function handleCardClick(card: PlaceCard) {
    setSelectedCard(card)
    setSheetOpen(true)
  }

  // Selection helpers
  const showSelect = selectedIds.size > 0

  function handleSelect(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (checked) {
        next.add(id)
      } else {
        next.delete(id)
      }
      return next
    })
  }

  function selectAll() {
    setSelectedIds(new Set(sortedPlaces.map((p) => p.id)))
  }

  function deselectAll() {
    setSelectedIds(new Set())
  }

  // Bulk actions
  function handleBulkVerify() {
    batchVerify(Array.from(selectedIds))
    deselectAll()
  }

  function handleBulkReject() {
    batchReject(Array.from(selectedIds))
    deselectAll()
  }

  function handleBulkDelete() {
    for (const id of selectedIds) {
      deletePlaceCard(id)
    }
    deselectAll()
  }

  function handleBulkAddToList(listId: string) {
    addToResearchList(listId, Array.from(selectedIds))
    deselectAll()
  }

  function handleBulkAddToTrip(tripId: string) {
    for (const id of selectedIds) {
      updatePlaceCard(id, { tripId })
    }
    deselectAll()
  }

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE)
  }, [])

  return (
    <AnimatedSection>
      {isLoadingPlaces && placeCards.length === 0 ? (
        <SkeletonPlaces />
      ) : placesError ? (
        <EmptyState
          icon={<AlertTriangle />}
          title="Couldn't load places"
          description={placesError}
          action={{ label: "Retry", onClick: () => void loadPlaces() }}
        />
      ) : (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">Places</h1>
              <Badge variant="secondary">{placeCards.length}</Badge>
            </div>
            <p className="mt-1 text-gray-500">
              Your extracted and saved places library
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/app/import" />}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Import Reels
            </Button>

            {trips.length > 0 && (
              <Select onValueChange={(tripId) => {
                // Add all selected places to the chosen trip
                if (selectedIds.size > 0) {
                  handleBulkAddToTrip(tripId)
                }
              }}>
                <SelectTrigger className="w-40" aria-label="Add to trip">
                  <SelectValue placeholder="Add to Trip" />
                </SelectTrigger>
                <SelectContent>
                  {trips.map((trip) => (
                    <SelectItem key={trip.id} value={trip.id}>
                      {trip.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="all-places">
          <TabsList>
            <TabsTrigger value="all-places">All Places</TabsTrigger>
            <TabsTrigger value="research-lists">Research Lists</TabsTrigger>
            <TabsTrigger value="saved-for-trip">Saved for Trip</TabsTrigger>
          </TabsList>

          {/* ── ALL PLACES ── */}
          <TabsContent value="all-places" className="mt-6">
            <PlaceFilters />

            {/* Toolbar: sort, view, selection toggles, count */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-44" aria-label="Sort places">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Recently Added</SelectItem>
                    <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                    <SelectItem value="rating-desc">Rating (High-Low)</SelectItem>
                    <SelectItem value="confidence-desc">Confidence (High-Low)</SelectItem>
                  </SelectContent>
                </Select>

                <Separator orientation="vertical" className="mx-1 h-6" />

                {/* View toggle */}
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon-sm"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon-sm"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  aria-pressed={viewMode === "list"}
                >
                  <LayoutList className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Separator orientation="vertical" className="mx-1 h-6" />

                {/* Selection toggles */}
                <Button variant="ghost" size="xs" onClick={selectAll}>
                  Select All
                </Button>
                {selectedIds.size > 0 && (
                  <Button variant="ghost" size="xs" onClick={deselectAll}>
                    Deselect All
                  </Button>
                )}
              </div>

              <p className="text-sm text-gray-500">
                Showing {Math.min(visibleCount, sortedPlaces.length)} of{" "}
                {sortedPlaces.length} places
              </p>
            </div>

            {/* Place cards */}
            {placeCards.length === 0 ? (
              <EmptyState
                icon={<MapPin />}
                title="No places yet"
                description="Import some reels to start building your places library."
                action={{ label: "Import Reels", onClick: () => window.location.href = "/app/import" }}
              />
            ) : sortedPlaces.length === 0 ? (
              <EmptyState
                icon={<MapPin />}
                title="No places match your filters"
                description="Try adjusting your filters to see more results."
                action={{ label: "Reset Filters", onClick: () => resetFilters() }}
              />
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {visiblePlaces.map((card) => (
                  <PlaceCardFull
                    key={card.id}
                    card={card}
                    onClick={() => handleCardClick(card)}
                    selected={selectedIds.has(card.id)}
                    onSelect={handleSelect}
                    showSelect={showSelect || selectedIds.size === 0}
                    variant="grid"
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {visiblePlaces.map((card) => (
                  <PlaceCardFull
                    key={card.id}
                    card={card}
                    onClick={() => handleCardClick(card)}
                    selected={selectedIds.has(card.id)}
                    onSelect={handleSelect}
                    showSelect={showSelect || selectedIds.size === 0}
                    variant="list"
                  />
                ))}
              </div>
            )}

            {/* Load more */}
            {visibleCount < sortedPlaces.length && (
              <div className="mt-6 flex justify-center">
                <Button variant="outline" onClick={handleLoadMore}>
                  Load More ({sortedPlaces.length - visibleCount} remaining)
                </Button>
              </div>
            )}
          </TabsContent>

          {/* ── RESEARCH LISTS ── */}
          <TabsContent value="research-lists" className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                {researchLists.length} list{researchLists.length !== 1 ? "s" : ""}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCreateListOpen(true)}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                New List
              </Button>
            </div>

            {researchLists.length === 0 ? (
              <EmptyState
                icon={<List />}
                title="No research lists"
                description="Create a list to organize your extracted places."
                action={{
                  label: "Create List",
                  onClick: () => setCreateListOpen(true),
                }}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {researchLists.map((list) => (
                  <ResearchListCard
                    key={list.id}
                    list={list}
                    onPlaceClick={(cardId) => {
                      const card = placeCards.find((c) => c.id === cardId)
                      if (card) handleCardClick(card)
                    }}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* ── SAVED FOR TRIP ── */}
          <TabsContent value="saved-for-trip" className="mt-6">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Select value={selectedTripId} onValueChange={setSelectedTripId}>
                <SelectTrigger className="w-52" aria-label="Filter by trip">
                  <SelectValue placeholder="Select a trip" />
                </SelectTrigger>
                <SelectContent>
                  {trips.map((trip) => (
                    <SelectItem key={trip.id} value={trip.id}>
                      {trip.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedTripId && (
                <Button
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  render={<Link href={`/app/trips/${selectedTripId}`} />}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Open Trip
                </Button>
              )}
            </div>

            {!selectedTripId ? (
              <EmptyState
                icon={<MapPin />}
                title="Select a trip"
                description="Choose a trip above to see its saved places."
              />
            ) : tripPlaces.length === 0 ? (
              <EmptyState
                icon={<MapPin />}
                title="No places saved"
                description="Add places to this trip from the All Places tab."
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {tripPlaces.map((card) => (
                  <PlaceCardFull
                    key={card.id}
                    card={card}
                    onClick={() => handleCardClick(card)}
                    variant="grid"
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      )}

      {/* Bulk action bar — always rendered so selection state persists */}
      {!isLoadingPlaces && !placesError && (
      <>
      {/* Bulk action bar */}
      <BulkActionBar
        selectedCount={selectedIds.size}
        onVerify={handleBulkVerify}
        onReject={handleBulkReject}
        onAddToList={handleBulkAddToList}
        onAddToTrip={handleBulkAddToTrip}
        onDelete={handleBulkDelete}
        lists={researchLists}
        trips={trips}
      />

      {/* Enrichment panel */}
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
      )}
    </AnimatedSection>
  )
}
