"use client"

import { MoreHorizontal, Clock, Pencil, CheckCircle2, XCircle, Trash2 } from "lucide-react"
import { CategoryBadge } from "@/components/shared/category-badge"
import { PlaceImage } from "@/components/shared/place-image"
import { RatingStars } from "@/components/shared/rating-stars"
import { PriceLevelIndicator } from "@/components/shared/price-level"
import { ConfidenceIndicator } from "@/components/import/confidence-indicator"
import { PlatformBadge } from "@/components/shared/platform-badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { usePlaceStore } from "@/stores/place-store"
import { useTripStore } from "@/stores/trip-store"
import type { PlaceCard } from "@/types"

interface PlaceCardFullProps {
  card: PlaceCard
  onClick?: () => void
  selected?: boolean
  onSelect?: (id: string, checked: boolean) => void
  showSelect?: boolean
  variant?: "grid" | "list"
}

const statusBadge: Record<string, { label: string; className: string }> = {
  verified: {
    label: "Verified",
    className: "bg-green-50 text-green-600",
  },
  unverified: {
    label: "Unverified",
    className: "bg-yellow-50 text-yellow-600",
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-50 text-red-500",
  },
}

export function PlaceCardFull({
  card,
  onClick,
  selected = false,
  onSelect,
  showSelect = false,
  variant = "grid",
}: PlaceCardFullProps) {
  const verifyPlace = usePlaceStore((s) => s.verifyPlace)
  const rejectPlace = usePlaceStore((s) => s.rejectPlace)
  const deletePlaceCard = usePlaceStore((s) => s.deletePlaceCard)
  const addToResearchList = usePlaceStore((s) => s.addToResearchList)
  const researchLists = usePlaceStore((s) => s.researchLists)
  const trips = useTripStore((s) => s.trips)
  const updatePlaceCard = usePlaceStore((s) => s.updatePlaceCard)

  const badge = statusBadge[card.verificationStatus]
  const platform = card.sourceReelId?.includes("tiktok") ? "tiktok" as const : "instagram" as const

  function handleCheckboxChange(checked: boolean | "indeterminate") {
    onSelect?.(card.id, checked === true)
  }

  if (variant === "list") {
    return (
      <div className="group flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-neu-sm transition-all hover:shadow-neu">
        {showSelect && (
          <Checkbox
            checked={selected}
            onCheckedChange={handleCheckboxChange}
            aria-label={`Select ${card.name}`}
          />
        )}
        <button
          type="button"
          onClick={onClick}
          className="flex min-w-0 flex-1 items-center gap-4 text-left"
        >
          <span className="truncate font-medium">{card.name}</span>
          <CategoryBadge category={card.category} className="shrink-0" />
          <RatingStars rating={card.rating} />
          <PriceLevelIndicator level={card.priceLevel} />
          <ConfidenceIndicator score={card.confidenceScore} className="max-w-[140px]" />
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
        </button>
        <CardActionMenu
          card={card}
          onEdit={onClick}
          onVerify={() => verifyPlace(card.id)}
          onReject={() => rejectPlace(card.id)}
          onDelete={() => deletePlaceCard(card.id)}
          trips={trips}
          researchLists={researchLists}
          onAddToTrip={(tripId) => updatePlaceCard(card.id, { tripId })}
          onAddToList={(listId) => addToResearchList(listId, [card.id])}
        />
      </div>
    )
  }

  return (
    <article
      className="group cursor-pointer rounded-xl bg-white p-5 shadow-neu-sm transition-all hover:-translate-y-0.5 hover:shadow-neu"
    >
      <div className="flex gap-4">
        {/* Selection checkbox */}
        {showSelect && (
          <div className="flex shrink-0 items-start pt-1">
            <Checkbox
              checked={selected}
              onCheckedChange={handleCheckboxChange}
              aria-label={`Select ${card.name}`}
            />
          </div>
        )}

        {/* Image */}
        <div
          role="button"
          tabIndex={0}
          onClick={onClick}
          onKeyDown={(e) => {
            if (onClick && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault()
              onClick()
            }
          }}
          className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-gray-100"
        >
          <PlaceImage
            imageUrl={card.imageUrl}
            name={card.name}
            coordinates={card.coordinates}
            sizes="112px"
          />
        </div>

        {/* Content */}
        <div
          role="button"
          tabIndex={0}
          onClick={onClick}
          onKeyDown={(e) => {
            if (onClick && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault()
              onClick()
            }
          }}
          className="min-w-0 flex-1 space-y-2"
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate font-semibold">{card.name}</h3>
            <div className="flex shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <CardActionMenu
                card={card}
                onEdit={onClick}
                onVerify={() => verifyPlace(card.id)}
                onReject={() => rejectPlace(card.id)}
                onDelete={() => deletePlaceCard(card.id)}
                trips={trips}
                researchLists={researchLists}
                onAddToTrip={(tripId) => updatePlaceCard(card.id, { tripId })}
                onAddToList={(listId) => addToResearchList(listId, [card.id])}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={card.category} />
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${badge.className}`}
            >
              {badge.label}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <RatingStars rating={card.rating} />
            <PriceLevelIndicator level={card.priceLevel} />
            <ConfidenceIndicator score={card.confidenceScore} className="max-w-[180px]" />
          </div>

          <p className="line-clamp-2 text-sm text-gray-500">{card.description}</p>

          {/* Tags */}
          {card.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Bottom row: hours, duration, source */}
          <div className="flex flex-wrap items-center gap-3">
            {card.openingHours && (
              <p className="text-xs text-gray-400">{card.openingHours}</p>
            )}
            {card.estimatedDuration && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {card.estimatedDuration}
              </span>
            )}
            {card.sourceReelId && (
              <PlatformBadge platform={platform} />
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

/* ---- Action menu (3-dot dropdown) ---- */

interface CardActionMenuProps {
  card: PlaceCard
  onEdit?: () => void
  onVerify: () => void
  onReject: () => void
  onDelete: () => void
  trips: { id: string; name: string }[]
  researchLists: { id: string; name: string }[]
  onAddToTrip: (tripId: string) => void
  onAddToList: (listId: string) => void
}

function CardActionMenu({
  card,
  onEdit,
  onVerify,
  onReject,
  onDelete,
  trips,
  researchLists,
  onAddToTrip,
  onAddToList,
}: CardActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-xs" aria-label={`Actions for ${card.name}`} />
        }
      >
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {onEdit && (
          <DropdownMenuItem onClick={onEdit}>
            <Pencil className="h-4 w-4" aria-hidden="true" />
            Edit Details
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={onVerify}>
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Verify
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onReject}>
          <XCircle className="h-4 w-4" aria-hidden="true" />
          Reject
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        {trips.length > 0 && (
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Add to Trip</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {trips.map((trip) => (
                <DropdownMenuItem key={trip.id} onClick={() => onAddToTrip(trip.id)}>
                  {trip.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        )}

        {researchLists.length > 0 && (
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Add to List</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {researchLists.map((list) => (
                <DropdownMenuItem key={list.id} onClick={() => onAddToList(list.id)}>
                  {list.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        )}

        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={onDelete}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
