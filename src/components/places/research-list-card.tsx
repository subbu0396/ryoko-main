"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp, Pencil, Trash2, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { usePlaceStore } from "@/stores/place-store"
import { PlaceCardFull } from "@/components/places/place-card-full"
import { EditListDialog } from "@/components/places/edit-list-dialog"
import { AddPlacesDialog } from "@/components/places/add-places-dialog"
import type { ResearchList } from "@/types"

interface ResearchListCardProps {
  list: ResearchList
  onPlaceClick?: (cardId: string) => void
}

export function ResearchListCard({ list, onPlaceClick }: ResearchListCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [addPlacesOpen, setAddPlacesOpen] = useState(false)

  const placeCards = usePlaceStore((s) => s.placeCards)
  const deleteResearchList = usePlaceStore((s) => s.deleteResearchList)
  const removeFromResearchList = usePlaceStore((s) => s.removeFromResearchList)

  const listPlaces = placeCards.filter((c) => list.placeCardIds.includes(c.id))

  // Average confidence
  const avgConfidence =
    listPlaces.length > 0
      ? Math.round(listPlaces.reduce((sum, p) => sum + p.confidenceScore, 0) / listPlaces.length)
      : 0

  const dateStr = new Date(list.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  async function handleDelete() {
    await deleteResearchList(list.id)
    toast.success("List deleted")
    setDeleteConfirmOpen(false)
  }

  return (
    <>
      <div className="rounded-xl bg-white shadow-neu-sm transition-all hover:-translate-y-0.5 hover:shadow-neu">
        {/* Header */}
        <div className="flex items-center gap-3 p-4">
          <Button
            variant="ghost"
            onClick={() => setExpanded((v) => !v)}
            className="flex min-w-0 flex-1 items-center gap-3 text-left h-auto p-0"
            aria-expanded={expanded}
            aria-label={`${expanded ? "Collapse" : "Expand"} ${list.name}`}
          >
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{list.name}</h3>
              {list.description && (
                <p className="mt-0.5 truncate text-sm text-gray-500">
                  {list.description}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {list.placeCardIds.length} place{list.placeCardIds.length !== 1 ? "s" : ""}
                </span>
                {listPlaces.length > 0 && (
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600">
                    Avg. confidence: {avgConfidence}%
                  </span>
                )}
                {list.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-50 px-2 py-0.5 text-xs text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
                <span className="text-xs text-gray-400">{dateStr}</span>
              </div>
            </div>
            {expanded ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            )}
          </Button>

          {/* Action buttons */}
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setEditOpen(true)}
              aria-label={`Edit ${list.name}`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setDeleteConfirmOpen(true)}
              aria-label={`Delete ${list.name}`}
              className="text-red-500 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t px-4 pb-4 pt-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs text-gray-400">
                    {listPlaces.length} place{listPlaces.length !== 1 ? "s" : ""} in this list
                  </p>
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => setAddPlacesOpen(true)}
                    aria-label="Add places to this list"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Add Places
                  </Button>
                </div>

                {listPlaces.length === 0 ? (
                  <p className="py-4 text-center text-sm text-gray-400">
                    No places in this list yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {listPlaces.map((card) => (
                      <div key={card.id} className="group/item relative">
                        <PlaceCardFull
                          card={card}
                          onClick={() => onPlaceClick?.(card.id)}
                        />
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={async () => {
                            await removeFromResearchList(list.id, card.id)
                            toast.success("Removed from list")
                          }}
                          className="absolute right-2 top-2 opacity-0 transition-opacity group-hover/item:opacity-100"
                          aria-label={`Remove ${card.name} from list`}
                        >
                          <X className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Edit dialog */}
      <EditListDialog open={editOpen} onOpenChange={setEditOpen} list={list} />

      {/* Add places dialog */}
      <AddPlacesDialog
        open={addPlacesOpen}
        onOpenChange={setAddPlacesOpen}
        listId={list.id}
        existingPlaceIds={list.placeCardIds}
      />

      {/* Delete confirmation */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete &quot;{list.name}&quot;?</DialogTitle>
            <DialogDescription>
              This will delete the research list. Places in the list will not be deleted.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete List
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
