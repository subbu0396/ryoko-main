"use client"

import { useState, useEffect } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PlatformBadge } from "@/components/shared/platform-badge"
import { TagEditor } from "@/components/shared/tag-editor"
import { VerifyRejectActions } from "@/components/shared/verify-reject-actions"
import { ConfidenceIndicator } from "@/components/import/confidence-indicator"
import { usePlaceStore } from "@/stores/place-store"
import { PLACE_CATEGORIES } from "@/lib/constants"
import type { PlaceCard, PlaceCategory } from "@/types"

interface EnrichmentPanelProps {
  placeCard: PlaceCard
  open: boolean
  onClose: () => void
}

export function EnrichmentPanel({ placeCard, open, onClose }: EnrichmentPanelProps) {
  const updatePlaceCard = usePlaceStore((s) => s.updatePlaceCard)
  const verifyPlace = usePlaceStore((s) => s.verifyPlace)
  const rejectPlace = usePlaceStore((s) => s.rejectPlace)

  const [name, setName] = useState(placeCard.name)
  const [description, setDescription] = useState(placeCard.description)
  const [category, setCategory] = useState<PlaceCategory>(placeCard.category)
  const [openingHours, setOpeningHours] = useState(placeCard.openingHours ?? "")
  const [notes, setNotes] = useState(placeCard.notes ?? "")
  const [tags, setTags] = useState<string[]>([...placeCard.tags])

  useEffect(() => {
    setName(placeCard.name)
    setDescription(placeCard.description)
    setCategory(placeCard.category)
    setOpeningHours(placeCard.openingHours ?? "")
    setNotes(placeCard.notes ?? "")
    setTags([...placeCard.tags])
  }, [placeCard.id])

  function handleSave() {
    updatePlaceCard(placeCard.id, {
      name,
      description,
      category,
      openingHours: openingHours || undefined,
      notes: notes || undefined,
      tags,
    })
    onClose()
  }

  function handleVerify() {
    verifyPlace(placeCard.id)
    onClose()
  }

  function handleReject() {
    rejectPlace(placeCard.id)
    onClose()
  }

  // Detect platform from source reel id
  const platform = placeCard.sourceReelId?.includes("tiktok") ? "tiktok" : "instagram"

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="pt-6">
          <SheetTitle>Edit Place Details</SheetTitle>
          <SheetDescription>
            Review and enrich the extracted place information
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5 px-4 pb-6">
          {/* Source info */}
          <div className="flex items-center gap-2">
            <PlatformBadge platform={platform} />
            <span className="text-xs text-gray-500">Extracted from reel</span>
          </div>

          {/* Name */}
          <div className="space-y-1.5">
            <label htmlFor="ep-name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="ep-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label htmlFor="ep-description" className="text-sm font-medium">
              Description
            </label>
            <Textarea
              id="ep-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Category</label>
            <Select
              value={category}
              onValueChange={(val) => setCategory(val as PlaceCategory)}
            >
              <SelectTrigger className="w-full" aria-label="Category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PLACE_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Opening hours */}
          <div className="space-y-1.5">
            <label htmlFor="ep-hours" className="text-sm font-medium">
              Opening Hours
            </label>
            <Input
              id="ep-hours"
              value={openingHours}
              onChange={(e) => setOpeningHours(e.target.value)}
              placeholder="e.g. Mon-Fri 9am-5pm"
            />
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label htmlFor="ep-notes" className="text-sm font-medium">
              Notes
            </label>
            <Textarea
              id="ep-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Personal notes about this place"
            />
          </div>

          {/* Tags editor */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Tags</label>
            <TagEditor
              tags={tags}
              onTagsChange={setTags}
              placeholder="Add a tag..."
            />
          </div>

          {/* Confidence (read-only) */}
          <ConfidenceIndicator score={placeCard.confidenceScore} />

          {/* Action buttons */}
          <VerifyRejectActions
            placeId={placeCard.id}
            status={placeCard.verificationStatus}
            onVerify={handleVerify}
            onReject={handleReject}
          />

          <Button className="w-full" onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
