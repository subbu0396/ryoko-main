"use client"

import { Star, StarHalf } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingStarsProps {
  rating: number
  className?: string
  size?: "sm" | "md"
}

export function RatingStars({
  rating,
  className,
  size = "sm",
}: RatingStarsProps) {
  const sizeClass = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"
  const fullStars = Math.floor(rating)
  const hasHalf = rating % 1 >= 0.5

  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`Rating: ${rating} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }, (_, i) => {
        if (i < fullStars) {
          return (
            <Star
              key={i}
              className={cn(sizeClass, "text-amber-500")}
              fill="currentColor"
              stroke="currentColor"
              aria-hidden="true"
            />
          )
        }
        if (i === fullStars && hasHalf) {
          return (
            <StarHalf
              key={i}
              className={cn(sizeClass, "text-amber-500")}
              fill="currentColor"
              stroke="currentColor"
              aria-hidden="true"
            />
          )
        }
        return (
          <Star
            key={i}
            className={cn(sizeClass, "text-gray-300")}
            fill="none"
            aria-hidden="true"
          />
        )
      })}
    </span>
  )
}
