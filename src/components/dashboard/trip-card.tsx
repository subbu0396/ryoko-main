"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Users, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Trip } from "@/types"
import { cn } from "@/lib/utils"

const statusConfig: Record<
  Trip["status"],
  { label: string; className: string }
> = {
  planning: {
    label: "Planning",
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  },
  active: {
    label: "Active",
    className: "bg-green-100 text-green-800 hover:bg-green-100",
  },
  completed: {
    label: "Completed",
    className: "bg-gray-100 text-gray-600 hover:bg-gray-100",
  },
}

const paceConfig: Record<
  Trip["pacePreference"],
  { label: string; className: string }
> = {
  relaxed: {
    label: "Relaxed",
    className: "bg-blue-50 text-blue-700 hover:bg-blue-50",
  },
  normal: {
    label: "Normal",
    className: "bg-gray-50 text-gray-600 hover:bg-gray-50",
  },
  packed: {
    label: "Packed",
    className: "bg-orange-50 text-orange-700 hover:bg-orange-50",
  },
}

function getGradient(destination: string): string {
  const lower = destination.toLowerCase()
  if (lower.includes("bali") || lower.includes("beach"))
    return "from-blue-100 to-cyan-50"
  if (lower.includes("tokyo") || lower.includes("japan"))
    return "from-rose-100 to-pink-50"
  if (lower.includes("santorini") || lower.includes("greece"))
    return "from-violet-100 to-purple-50"
  if (lower.includes("paris") || lower.includes("france"))
    return "from-amber-100 to-yellow-50"
  return "from-gray-100 to-slate-50"
}

function formatDateRange(start: string, end: string): string {
  const startDate = new Date(start + "T00:00:00")
  const endDate = new Date(end + "T00:00:00")
  const opts: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
  }
  return `${startDate.toLocaleDateString("en-US", opts)} - ${endDate.toLocaleDateString("en-US", opts)}, ${endDate.getFullYear()}`
}

interface TripCardProps {
  trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
  const status = statusConfig[trip.status]
  const pace = paceConfig[trip.pacePreference]
  const gradient = getGradient(trip.destination)

  return (
    <Link href={`/app/trips/${trip.id}`}>
      <motion.article
        className="bg-white rounded-xl overflow-hidden shadow-neu-sm cursor-pointer transition-shadow hover:shadow-neu-hover"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        {/* Cover image */}
        <div className="relative h-32 overflow-hidden">
          {trip.coverImageUrl ? (
            <Image
              src={trip.coverImageUrl}
              alt={trip.destination}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          ) : (
            <div className={cn("h-full bg-gradient-to-br", gradient)} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <h3 className="absolute bottom-4 left-4 font-semibold text-white text-lg drop-shadow-sm">
            {trip.destination}
          </h3>
        </div>

        {/* Body */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-900">{trip.name}</p>
            <Badge variant="secondary" className={cn("text-xs", status.className)}>
              {status.label}
            </Badge>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <Calendar className="w-3.5 h-3.5" />
            {formatDateRange(trip.startDate, trip.endDate)}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Users className="w-3.5 h-3.5" />
              <span>
                {trip.travelersCount}{" "}
                {trip.travelersCount === 1 ? "traveler" : "travelers"}
              </span>
            </div>
            <Badge variant="secondary" className={cn("text-xs", pace.className)}>
              {pace.label}
            </Badge>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
