"use client"

import { cn } from "@/lib/utils"
import type { PriceLevel } from "@/types"

interface PriceLevelProps {
  level: PriceLevel
  className?: string
}

const priceLevelMap: Record<PriceLevel, number> = {
  $: 1,
  $$: 2,
  $$$: 3,
  $$$$: 4,
}

export function PriceLevelIndicator({ level, className }: PriceLevelProps) {
  const count = priceLevelMap[level]

  return (
    <span
      className={cn("text-sm", className)}
      aria-label={`Price level: ${level}`}
    >
      {Array.from({ length: 4 }, (_, i) => (
        <span
          key={i}
          className={
            i < count
              ? "font-medium text-foreground"
              : "text-muted-foreground/40"
          }
        >
          $
        </span>
      ))}
    </span>
  )
}
