"use client"

import {
  UtensilsCrossed,
  Bed,
  Landmark,
  Coffee,
  Wine,
  ShoppingBag,
  Mountain,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { PlaceCategory } from "@/types"

interface CategoryBadgeProps {
  category: PlaceCategory
  className?: string
  showIcon?: boolean
}

const categoryConfig: Record<
  PlaceCategory,
  { bg: string; text: string; icon: React.ElementType; label: string }
> = {
  restaurant: {
    bg: "bg-[#FFF7ED]",
    text: "text-[#C2410C]",
    icon: UtensilsCrossed,
    label: "Restaurant",
  },
  hotel: {
    bg: "bg-[#EFF6FF]",
    text: "text-[#1D4ED8]",
    icon: Bed,
    label: "Hotel",
  },
  attraction: {
    bg: "bg-[#F0FDF4]",
    text: "text-[#15803D]",
    icon: Landmark,
    label: "Attraction",
  },
  cafe: {
    bg: "bg-[#FDF4FF]",
    text: "text-[#7E22CE]",
    icon: Coffee,
    label: "Cafe",
  },
  bar: {
    bg: "bg-[#FFF1F2]",
    text: "text-[#BE123C]",
    icon: Wine,
    label: "Bar",
  },
  shop: {
    bg: "bg-[#FFFBEB]",
    text: "text-[#A16207]",
    icon: ShoppingBag,
    label: "Shop",
  },
  landmark: {
    bg: "bg-[#F0F9FF]",
    text: "text-[#0369A1]",
    icon: Mountain,
    label: "Landmark",
  },
}

export function CategoryBadge({
  category,
  className,
  showIcon = true,
}: CategoryBadgeProps) {
  const config = categoryConfig[category]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize",
        config.bg,
        config.text,
        className
      )}
    >
      {showIcon && <Icon className="h-3 w-3" aria-hidden="true" />}
      {config.label}
    </span>
  )
}
