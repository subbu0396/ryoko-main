"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { CategoryBadge } from "@/components/shared/category-badge"
import { usePlaceStore } from "@/stores/place-store"

interface AddPlacesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  listId: string
  existingPlaceIds: string[]
}

export function AddPlacesDialog({
  open,
  onOpenChange,
  listId,
  existingPlaceIds,
}: AddPlacesDialogProps) {
  const placeCards = usePlaceStore((s) => s.placeCards)
  const addToResearchList = usePlaceStore((s) => s.addToResearchList)

  const [search, setSearch] = useState("")
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const availablePlaces = useMemo(() => {
    const query = search.toLowerCase()
    return placeCards.filter((card) => {
      if (existingPlaceIds.includes(card.id)) return false
      if (!query) return true
      return (
        card.name.toLowerCase().includes(query) ||
        card.description.toLowerCase().includes(query) ||
        card.tags.some((t) => t.toLowerCase().includes(query))
      )
    })
  }, [placeCards, existingPlaceIds, search])

  function togglePlace(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  async function handleAdd() {
    if (selectedIds.size === 0) return
    const count = selectedIds.size
    await addToResearchList(listId, Array.from(selectedIds))
    toast.success(`Added ${count} place${count !== 1 ? "s" : ""} to list`)
    setSelectedIds(new Set())
    setSearch("")
    onOpenChange(false)
  }

  function handleOpenChange(isOpen: boolean) {
    if (!isOpen) {
      setSelectedIds(new Set())
      setSearch("")
    }
    onOpenChange(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Places to List</DialogTitle>
          <DialogDescription>
            Select places to add to this research list
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search places..."
              className="pl-9"
              aria-label="Search places to add"
            />
          </div>

          <div className="max-h-64 overflow-y-auto rounded-lg border">
            {availablePlaces.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-400">
                No available places found
              </p>
            ) : (
              <ul className="divide-y">
                {availablePlaces.map((card) => (
                  <li key={card.id}>
                    <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-gray-50">
                      <Checkbox
                        checked={selectedIds.has(card.id)}
                        onCheckedChange={() => togglePlace(card.id)}
                        aria-label={`Select ${card.name}`}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{card.name}</span>
                        <span className="block truncate text-xs text-gray-400">{card.description}</span>
                      </span>
                      <CategoryBadge category={card.category} className="shrink-0" />
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleAdd} disabled={selectedIds.size === 0}>
            Add Selected ({selectedIds.size})
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
