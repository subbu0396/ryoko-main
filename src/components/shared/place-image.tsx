"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

interface PlaceImageProps {
  imageUrl?: string
  name: string
  coordinates?: { lat: number; lng: number }
  className?: string
  sizes?: string
}

/**
 * Renders a place image with fallback to a static map tile when no image is available.
 * Uses CARTO positron tiles (same provider as mapcn) — free, no API key required.
 */
export function PlaceImage({
  imageUrl,
  name,
  coordinates,
  className,
  sizes = "200px",
}: PlaceImageProps) {
  // If we have a real image, use it
  if (imageUrl) {
    return (
      <Image
        src={imageUrl}
        alt={name}
        fill
        className={cn("object-cover", className)}
        sizes={sizes}
      />
    )
  }

  // Fallback: static map tile from CARTO (free, no key)
  if (coordinates) {
    const { lat, lng } = coordinates
    // CARTO positron tile at zoom 14 — centered on the coordinates
    // Tile math: convert lat/lng to tile x/y at zoom level
    const zoom = 14
    const n = Math.pow(2, zoom)
    const tileX = Math.floor(((lng + 180) / 360) * n)
    const latRad = (lat * Math.PI) / 180
    const tileY = Math.floor(
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
    )
    const tileUrl = `https://basemaps.cartocdn.com/light_all/${zoom}/${tileX}/${tileY}@2x.png`

    return (
      <div className="relative h-full w-full">
        <Image
          src={tileUrl}
          alt={`Map of ${name}`}
          fill
          className={cn("object-cover opacity-80", className)}
          sizes={sizes}
          unoptimized
        />
        {/* Pin overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-4 rounded-full border-2 border-white bg-brand-accent shadow-md" />
        </div>
      </div>
    )
  }

  // Final fallback: subtle gradient placeholder
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-50">
      <div className="text-2xl font-bold text-gray-200">
        {name.charAt(0).toUpperCase()}
      </div>
    </div>
  )
}
